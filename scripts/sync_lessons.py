"""Sync only selected educational PDFs. The task runs an installed local copy
in its own directory, never executable code from the fetched checkout."""
import argparse
import hashlib
import io
import json
import logging
from logging.handlers import RotatingFileHandler
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import time
import unicodedata

from pypdf import PdfReader

REMOTE = "https://github.com/espadakiller/Dojomath.git"
CATALOG = "lib/chapters.json"
LEVELS = {"4e": "4eme", "6e": "6emee"}
KINDS = {"lecon": "Cours", "cours": "Cours", "exercices": "Exercices",
         "corrige": "Corrigé", "activite": "Activité", "quiz": "Quiz"}
GRACE = 3600


def slug(value):
    simple = unicodedata.normalize("NFKD", value.casefold()).encode("ascii", "ignore").decode()
    return re.sub("[^a-z0-9]+", "-", simple).strip("-")


def digest(data):
    return hashlib.sha256(data).hexdigest()


def read(path):
    return json.loads(path.read_text(encoding="utf-8"))


def save(path, data):
    tmp = path.with_suffix(".tmp")
    tmp.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8", newline="\n")
    tmp.replace(path)


def folders(root):
    if not root.is_dir():
        raise FileNotFoundError(root)
    result = {}
    for grade, level in LEVELS.items():
        parent = root / level
        if not parent.is_dir() or parent.resolve().parent != root:
            raise ValueError(f"Niveau absent ou redirigé : {level}")
        for folder in parent.iterdir():
            match = re.fullmatch(r"Chapitre\s+(\d{1,2})\s*[-–]\s*(.+)", folder.name, re.I)
            if not match or not folder.is_dir() or folder.resolve().parent != parent:
                continue
            key = (grade, int(match[1]))
            if not key[1] or key in result:
                raise ValueError(f"Numéro de chapitre ambigu : {folder}")
            result[key] = (folder, match[2].strip())
    return result


def eligible(folder):
    for path in folder.glob("*.pdf"):
        if (path.is_file() and not path.is_symlink() and path.resolve().parent == folder
                and path.stat().st_size <= 20 * 1024 * 1024):
            yield path


def initialize(root, repo):
    """Match existing public documents by content within their own chapter."""
    dirs = folders(root)
    tracked = {}
    for grade, chapters in read(repo / CATALOG).items():
        for ch in chapters:
            folder, _ = dirs[grade, ch["number"]]
            names = {digest(f.read_bytes()): f.name for f in eligible(folder)}
            for doc in ch["documents"]:
                url = doc["href"]
                checksum = digest((repo / ("public" + url)).read_bytes())
                tracked[url] = {"name": names[checksum], "sha": checksum, "doc": doc}
    return {"root": str(root), "files": tracked}


def inspect_pdf(data):
    if not data.startswith(b"%PDF-") or b"%%EOF" not in data[-2048:]:
        raise ValueError("PDF incomplet")
    reader = PdfReader(io.BytesIO(data))
    if reader.is_encrypted or not 1 <= len(reader.pages) <= 200:
        raise ValueError("PDF protégé ou nombre de pages invalide")
    # A default page/zoom destination and C2PA provenance are common on printed worksheets.
    root = reader.root_object
    names = root["/Names"] if "/Names" in root else {}
    if ("/AA" in root or "/AcroForm" in root or "/JavaScript" in names
            or ("/OpenAction" in root and not isinstance(root["/OpenAction"], list))
            or any(a.name != "Content Credentials" or a.subtype not in (None, "/application/c2pa")
                   for a in reader.attachment_list)):
        raise ValueError("PDF interactif ou pièces jointes")
    return len(reader.pages)


def plan(state, now):
    dirs = folders(Path(state["root"]))
    tracked = state["files"]
    candidates = {}
    changes = {}
    for (grade, number), (folder, title) in dirs.items():
        prefix = f"/fiches/{grade}/{number:02d}-"
        known = {entry["name"].casefold(): url for url, entry in tracked.items() if url.startswith(prefix)}
        for path in eligible(folder):
            url = known.get(path.name.casefold())
            if url:
                doc = tracked[url]["doc"].copy()
            else:
                fields = path.stem.split(" - ", 2)
                if len(fields) != 3 or fields[0].casefold() != "dojomath":
                    continue
                kind = KINDS.get(slug(fields[1]))
                name = fields[2].strip()
                if not kind or not slug(name) or len(name) > 100:
                    logging.warning("Nom à vérifier : %s", path)
                    continue
                url = prefix + slug(kind) + "-" + slug(name) + ".pdf"
                if url in tracked or url in candidates:
                    raise ValueError(f"Deux fichiers pour la même adresse : {url}")
                doc = {"kind": kind, "title": name, "href": url}
            candidates[url] = (path, title, doc)

    for url, (path, title, doc) in candidates.items():
        old = tracked.get(url, {})
        old.pop("missing", None)
        if now - path.stat().st_mtime < 60:
            continue
        data = path.read_bytes()
        checksum = digest(data)
        if checksum == old.get("sha"):
            continue
        try:
            doc["pages"] = inspect_pdf(data)
        except Exception as exc:
            logging.warning("Non publié %s : %s", path, exc)
            continue
        changes[url] = (data, title, {"name": path.name, "sha": checksum, "doc": doc})

    for url, entry in tracked.items():
        if url in candidates or not entry["sha"]:
            continue
        grade, number = parse_url(url)
        directory = dirs.get((grade, number))
        if not directory or (directory[0] / entry["name"]).exists():
            entry.pop("missing", None)
            continue
        if now - entry.setdefault("missing", now) >= GRACE:
            changes[url] = None
    if sum(value is None for value in changes.values()) > 3:
        raise ValueError("Retrait groupé suspendu. Vérifier les fichiers sources.")
    return changes


def parse_url(url):
    m = re.fullmatch(r"/fiches/(4e|6e)/(\d\d)-[a-z0-9-]+\.pdf", url)
    if not m:
        raise ValueError(f"Adresse inattendue : {url}")
    return m[1], int(m[2])


def update(repo, state, changes):
    catalog = read(repo / CATALOG)
    paths = [CATALOG]
    for url, change in changes.items():
        grade, number = parse_url(url)
        target = repo / ("public" + url)
        if target.resolve() != target or not target.parent.is_dir():
            raise ValueError(url)
        current = digest(target.read_bytes()) if target.exists() else None
        desired = change[2]["sha"] if change else None
        if current == desired:
            continue  # previous push succeeded but was not acknowledged locally
        if current != state["files"].get(url, {}).get("sha"):
            raise ValueError(f"Version en ligne modifiée séparément : {url}")
        chapters = catalog[grade]
        chapter = next((ch for ch in chapters if ch["number"] == number), None)
        if chapter is None:
            if not change:
                raise ValueError(url)
            chapter = {"number": number, "title": change[1], "documents": []}
            chapters.append(chapter)
            chapters.sort(key=lambda c: c["number"])
        docs = chapter["documents"]
        doc = next((d for d in docs if d["href"] == url), None)
        if not change:
            docs.remove(doc)
            target.unlink()
            if not docs and "note" not in chapter and "reading" not in chapter:
                chapters.remove(chapter)
        else:
            if doc:
                doc["pages"] = change[2]["doc"]["pages"]
            else:
                docs.append(change[2]["doc"])
            target.write_bytes(change[0])
        paths.append("public" + url)
    if len(paths) > 1:
        save(repo / CATALOG, catalog)
    return paths


def git(cwd, *args):
    result = subprocess.run(["git", *args], cwd=cwd, timeout=160,
                            env={**os.environ, "GIT_TERMINAL_PROMPT": "0", "GCM_INTERACTIVE": "never"},
                            creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
                            capture_output=True)
    if result.returncode:
        raise RuntimeError(result.stderr.decode("utf-8", "replace")[-800:])
    return result.stdout


def publish(state, changes, remote=REMOTE):
    # Fresh shallow checkout: never stage the owner's local changes or push a pending commit.
    with tempfile.TemporaryDirectory(prefix="dojomath-") as tmp:
        repo = Path(tmp).resolve()
        git(repo, "clone", "--depth=1", "--branch=main", "--single-branch", remote, ".")
        paths = update(repo, state, changes)
        if len(paths) > 1:
            git(repo, "add", "--", *paths)
            git(repo, "diff", "--cached", "--check")
            git(repo, "commit", "-m", "Actualiser les PDF des cours gratuits")
            git(repo, "push", "origin", "HEAD:main")
    for url, change in changes.items():
        if change:
            state["files"][url] = change[2]
        else:
            state["files"][url]["sha"] = None


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--state", type=Path, default=Path("sources.json"))
    modes = parser.add_mutually_exclusive_group()
    modes.add_argument("--init", type=Path)
    modes.add_argument("--publish", action="store_true")
    args = parser.parse_args()
    log = RotatingFileHandler(args.state.with_suffix(".log"), maxBytes=500000, backupCount=2, encoding="utf-8")
    logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s",
                        handlers=[log] + ([logging.StreamHandler()] if sys.stderr else []))
    try:
        if args.init:
            if args.state.exists():
                raise FileExistsError(args.state)
            state = initialize(args.init.resolve(), Path.cwd().resolve())
            save(args.state, state)
            logging.info("%d PDF associés", len(state["files"]))
            return
        state = read(args.state)
        changes = plan(state, time.time())
        if args.publish:
            if changes:
                publish(state, changes)
            save(args.state, state)
        logging.info("%s : %d fichier(s) sur %d %s", "Publication" if args.publish else "Simulation",
                     len(changes), len(state["files"]), ", ".join(changes))
    except Exception:
        logging.exception("Synchronisation interrompue")
        raise


if __name__ == "__main__":
    main()
