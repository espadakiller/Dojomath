import { apiHandler, hasValidAdminToken, jsonError, rateLimit } from "@/lib/security";
import { assertPrivateStorage, isRaceId, raceHistory, readReport } from "@/lib/race/store";

export const runtime = "nodejs";

export const GET = apiHandler(async request => {
  const limited = await rateLimit(request, "admin:races", 60, 60000);
  if (limited) return limited;
  if (!hasValidAdminToken(request)) return jsonError("Accès refusé.", 401);
  const params = new URL(request.url).searchParams;
  const account = params.get("account");
  const run = params.get("run");
  if (!isRaceId(account) || (run !== null && !isRaceId(run))) return jsonError("Identifiant invalide.", 400);
  const headers = { "Cache-Control": "private, no-store" };
  await assertPrivateStorage();
  if (!run) return Response.json({ ok: true, history: await raceHistory(account) }, { headers });
  const file = await readReport(account, run);
  if (!file) return jsonError("Bilan introuvable.", 404);
  return new Response(file.html, {
    headers: {
      ...headers, "Content-Type": "text/html; charset=utf-8",
      "Content-Disposition": 'attachment; filename="dojomath-' + run + '.html"',
      "Content-Security-Policy": "default-src 'none'; style-src 'unsafe-inline'; sandbox",
      "X-Content-Type-Options": "nosniff",
    },
  });
});
