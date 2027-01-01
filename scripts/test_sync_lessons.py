"""Exercise synchronization against a disposable local remote. No network."""
from pathlib import Path
import tempfile
import time
import unittest

from pypdf import PdfWriter

import sync_lessons as sync


def worksheet(path, pages=1):
    writer = PdfWriter()
    for _ in range(pages):
        writer.add_blank_page(width=200, height=300)
    writer.write(path)


class SyncTest(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        base = Path(temp.name).resolve()
        source = base / "source"
        self.folder = source / "6emee/Chapitre 1 - Entiers"
        self.folder.mkdir(parents=True)
        (source / "4eme").mkdir()
        self.file = self.folder / "Fiche 1.pdf"
        worksheet(self.file)
        self.repo = base / "seed"
        self.repo.mkdir()
        (self.repo / "lib").mkdir()
        (self.repo / ".gitattributes").write_bytes((Path(__file__).resolve().parents[1] / ".gitattributes").read_bytes())
        (self.repo / "public/fiches/6e").mkdir(parents=True)
        self.url = "/fiches/6e/01-entiers.pdf"
        (self.repo / ("public" + self.url)).write_bytes(self.file.read_bytes())
        sync.save(self.repo / sync.CATALOG, {"6e": [{"title": "Entiers", "number": 1, "documents": [
            {"title": "Entiers", "kind": "Exercices", "pages": 1, "href": self.url}
        ]}], "4e": []})
        self.state = sync.initialize(source, self.repo)
        self.now = time.time() + 120

    def test_roundtrip(self):
        remote = self.repo.parent / "remote.git"
        sync.git(self.repo, "init", "-b", "main")
        sync.git(self.repo, "add", ".")
        sync.git(self.repo, "commit", "-m", "Données de test")
        sync.git(self.repo, "clone", "--bare", ".", str(remote))
        worksheet(self.folder / "Contrôle.pdf", 4)
        self.assertEqual(sync.plan(self.state, self.now), {})
        worksheet(self.file, 2)
        new = self.folder / "DojoMath - Leçon - Écrire un nombre.pdf"
        worksheet(new, 3)
        ch = self.folder.parent / "Chapitre 2 - Calcul"
        ch.mkdir()
        worksheet(ch / "DojoMath - Exercices - Calcul.pdf")
        changes = sync.plan(self.state, self.now)
        self.assertEqual(len(changes), 3)
        sync.publish(self.state, changes, str(remote))
        self.assertEqual(sync.plan(self.state, self.now), {})
        import json
        result = json.loads(sync.git(remote, "show", "main:" + sync.CATALOG))["6e"]
        self.assertEqual([d["pages"] for d in result[0]["documents"]], [2, 3])
        self.assertEqual(result[0]["documents"][1]["kind"], "Cours")
        self.assertEqual(result[1]["title"], "Calcul")
        self.assertNotIn("Contrôle".encode(), sync.git(remote, "ls-tree", "-r", "main"))
        self.file.unlink()
        self.assertFalse(sync.plan(self.state, self.now))
        later = self.now + sync.GRACE + 1
        sync.publish(self.state, sync.plan(self.state, later), str(remote))
        self.assertNotIn(self.url.encode(), sync.git(remote, "ls-tree", "-r", "main"))
        worksheet(self.file, 2)
        sync.publish(self.state, sync.plan(self.state, later), str(remote))
        self.assertIn(self.url.encode(), sync.git(remote, "ls-tree", "-r", "main"))

    def test_incomplete_or_missing(self):
        self.file.write_bytes(b"unfinished")
        self.assertFalse(sync.plan(self.state, self.now))
        self.folder.rename(self.folder.parent / "Sauvegarde")
        self.assertFalse(sync.plan(self.state, self.now + 36000))

    def test_remote_change(self):
        worksheet(self.file, 2)
        target = self.repo / ("public" + self.url)
        worksheet(target, 3)
        with self.assertRaises(ValueError):
            sync.update(self.repo, self.state, sync.plan(self.state, self.now))
        self.assertEqual(sync.inspect_pdf(target.read_bytes()), 3)


if __name__ == "__main__":
    unittest.main()
