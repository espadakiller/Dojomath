import { apiHandler, jsonError, readJsonBody } from "@/lib/security";
import { acknowledgeReports, authorizedDrive, pendingReports } from "@/lib/race/store";

export const runtime = "nodejs";
const headers = { "Cache-Control": "private, no-store" };

export const GET = apiHandler(async request => {
  if (!await authorizedDrive(request.headers.get("authorization"))) return jsonError("Accès refusé.", 401);
  return Response.json({ ok: true, files: await pendingReports() }, { headers });
});

export const POST = apiHandler(async request => {
  if (!await authorizedDrive(request.headers.get("authorization"))) return jsonError("Accès refusé.", 401);
  const json = await readJsonBody<{ ids?: unknown }>(request, 1024);
  if (!json.ok) return json.response;
  if (!await acknowledgeReports(json.data.ids)) return jsonError("Lot invalide.", 400);
  return Response.json({ ok: true }, { headers });
});
