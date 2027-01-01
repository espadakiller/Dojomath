import { getCurrentAccount } from "@/lib/local-auth";
import { apiHandler, asBoundedText, assertSameOrigin, jsonError, rateLimit, readJsonBody } from "@/lib/security";
import { LENGTH, restoreRace, result } from "@/lib/race/engine";
import { teacherReport } from "@/lib/race/report";
import { assertPrivateStorage, isRaceId, raceHistory, saveReport } from "@/lib/race/store";

export const runtime = "nodejs";
const headers = { "Cache-Control": "private, no-store" };

export const GET = apiHandler(async request => {
  const account = await getCurrentAccount();
  if (!account) return jsonError("Connecte-toi pour retrouver tes courses.", 401);
  const limited = await rateLimit(request, "race:history:" + account.id, 30, 60000);
  if (limited) return limited;
  await assertPrivateStorage();
  return Response.json({ ok: true, accountId: account.id, history: await raceHistory(account.id) }, { headers });
});

function studentName(value: unknown) {
  const name = asBoundedText(value, { min: 1, max: 80 }).normalize("NFC");
  return /\p{L}/u.test(name) && !/[\p{C}<>]/u.test(name) ? name : "";
}

export const POST = apiHandler(async request => {
  const denied = assertSameOrigin(request);
  if (denied) return denied;
  const account = await getCurrentAccount();
  if (!account) return jsonError("Ta session a expiré. Reconnecte-toi pour le suivi.", 401);
  const limited = await rateLimit(request, "race:write:" + account.id, 20, 600000);
  if (limited) return limited;
  const payload = await readJsonBody<Record<string, unknown>>(request, 16384);
  if (!payload.ok) return payload.response;
  const { runId, accountId, consent, answers } = payload.data;
  if (accountId !== account.id || consent !== true) return jsonError("Le suivi doit être activé sur ce compte.", 403);
  const firstName = studentName(payload.data.firstName);
  const lastName = studentName(payload.data.lastName);
  if (!firstName || !lastName || !isRaceId(runId)) return jsonError("Identité ou identifiant de course invalide.", 400);
  const race = restoreRace(answers);
  if (!race) return jsonError("Cette course est incomplète ou invalide.", 400);

  const createdAt = new Date().toISOString();
  const { grade, hits, count, reason } = result(race);
  await assertPrivateStorage();
  const summary = await saveReport(account.id, {
    summary: { runId, firstName, lastName, createdAt, grade, hits, omitted: LENGTH - count, fragile: !!reason },
    consent: true,
    answers: race.attempts.map(({ item, response }) => ({ id: item.id, response })),
    html: teacherReport(race, { firstName, lastName }, createdAt),
  });
  return summary ? Response.json({ ok: true, summary }, { headers }) :
    jsonError("Cet identifiant désigne déjà une autre course.", 409);
});
