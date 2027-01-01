import "server-only";
import { createHash, timingSafeEqual } from "node:crypto";
import { normalizeSupabaseUrl, StorageError } from "@/lib/supabase-store";
import type { RaceSummary } from "./history";

const bucket = "dojomath-races-v1";
const url = normalizeSupabaseUrl(process.env.SUPABASE_URL);
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
const uuid = /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/;
type RecordFile = {
  summary: RaceSummary;
  answers: { id: string; response: string | null }[];
  consent: true;
  html: string;
};

export function isRaceId(value: unknown): value is string {
  return typeof value === "string" && uuid.test(value);
}

function checkId(value: string) {
  if (!isRaceId(value)) throw new Error("Identifiant invalide");
  return value;
}

// Only the server uses the service key. Never generate a public URL for a report.
async function storage<T>(path: string, method = "GET", data?: object): Promise<T> {
  if (!url || !key) throw new StorageError("Stockage indisponible", 503);
  const res = await fetch(url + "/storage/v1/" + path, {
    method,
    headers: { apikey: key, Authorization: "Bearer " + key, "Content-Type": "application/json" },
    body: data && JSON.stringify(data),
    cache: "no-store",
    redirect: "error",
    signal: AbortSignal.timeout(10000),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    const status = Number(err.statusCode) || res.status;
    throw new StorageError("Stockage indisponible", status, err.error);
  }
  return res.json();
}

export async function assertPrivateStorage() {
  const info = await storage<{ public: boolean }>("bucket/" + bucket);
  if (info.public !== false) throw new StorageError("Espace non privé", 503);
}

async function read<T>(path: string): Promise<T | null> {
  try {
    return await storage<T>("object/authenticated/" + bucket + "/" + path);
  } catch (error) {
    if (error instanceof StorageError && error.status === 404) return null;
    throw error;
  }
}

async function create(path: string, data: object) {
  try {
    await storage("object/" + bucket + "/" + path, "POST", data);
    return true;
  } catch (error) {
    if (error instanceof StorageError && (error.status === 409 || error.code === "Duplicate")) return false;
    throw error;
  }
}

function list(prefix: string, limit: number, order: "asc" | "desc") {
  return storage<{ name: string }[]>("object/list/" + bucket, "POST", {
    prefix, limit, sortBy: { column: "created_at", order },
  });
}

function remove(prefixes: string[]) {
  return storage("object/" + bucket, "DELETE", { prefixes });
}

function folder(account: string) {
  return "runs/" + checkId(account) + "/";
}

function ticket(account: string, run: string) {
  return "pending/" + checkId(account) + "_" + checkId(run) + ".json";
}

export function readReport(account: string, run: string) {
  return read<RecordFile>(folder(account) + checkId(run) + ".json");
}

export async function saveReport(account: string, file: RecordFile) {
  const run = file.summary.runId;
  const inserted = await create(folder(account) + checkId(run) + ".json", file);
  const saved = inserted ? file : await readReport(account, run);
  if (!saved) throw new StorageError("Bilan indisponible", 503);
  if (!inserted && (saved.summary.firstName !== file.summary.firstName ||
    saved.summary.lastName !== file.summary.lastName ||
    JSON.stringify(saved.answers) !== JSON.stringify(file.answers))) return null;

  // A retry repairs a missing ticket. Drive uses the run ID to avoid duplicate files.
  await create(ticket(account, run), { version: 1 });
  return saved.summary;
}

export async function raceHistory(account: string) {
  const files = await list(folder(account), 20, "desc");
  const history: RaceSummary[] = [];
  for (let i = 0; i < files.length; i += 5) {
    const records = await Promise.all(files.slice(i, i + 5).map(f => readReport(account, f.name.replace(/\.json$/, ""))));
    for (const record of records) if (record) history.push(record.summary);
  }
  return history.sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export async function deleteRaceData(account: string) {
  const prefix = folder(account);
  for (;;) {
    const files = await list(prefix, 100, "asc");
    if (!files.length) return;
    const runs = files.map(f => checkId(f.name.replace(/\.json$/, "")));
    await remove(runs.map(run => ticket(account, run)));
    await remove(runs.map(run => prefix + run + ".json"));
    if (files.length < 100) return;
  }
}

// The private Apps Script generates and retains its own key. Only its fingerprint
// is registered out of band by the operator. Unpaired projects have no access.
export async function authorizedDrive(header: string | null) {
  const secret = header?.match(/^Bearer ([0-9a-f]{64})$/)?.[1];
  if (!secret) return false;
  await assertPrivateStorage();
  const config = await read<{ fingerprint: string }>("config/drive.json");
  if (!config || !/^[a-f0-9]{64}$/.test(config.fingerprint)) return false;
  return timingSafeEqual(createHash("sha256").update(secret).digest(), Buffer.from(config.fingerprint, "hex"));
}

export async function pendingReports() {
  const tickets = await list("pending/", 5, "asc");
  const files = await Promise.all(tickets.map(async entry => {
    const id = entry.name.replace(/\.json$/, "");
    const [account, run] = id.split("_");
    const file = await readReport(account, run);
    if (!file) {
      await remove([ticket(account, run)]);
      return null;
    }
    const { firstName, lastName, createdAt } = file.summary;
    const name = (firstName + " " + lastName).replace(/[^\p{L}\p{M} ’'-]/gu, "").slice(0, 100);
    return {
      id, html: file.html,
      filename: name + " - " + createdAt.slice(0, 10) + " - " + run + ".pdf",
    };
  }));
  return files.filter(file => file !== null);
}

export async function acknowledgeReports(ids: unknown) {
  if (!Array.isArray(ids) || !ids.length || ids.length > 5) return false;
  const paths = [];
  for (const id of ids) {
    if (typeof id !== "string" || id.length !== 73) return false;
    const [account, run] = id.split("_");
    if (!isRaceId(account) || !isRaceId(run)) return false;
    paths.push(ticket(account, run));
  }
  await remove(paths);
  return true;
}
