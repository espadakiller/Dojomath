// Run locally with --env-file=.env.local. Never accept a key, only the public
// fingerprint printed by installer() in the owner's private Apps Script project.
import assert from "node:assert/strict";
const fingerprint = process.argv[2];
assert.ok(/^[a-f0-9]{64}$/.test(fingerprint), "Empreinte publique invalide");
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
const url = process.env.SUPABASE_URL?.replace(/(\/rest\/v1)?\/?$/, "");
assert.ok(key && url?.startsWith("https://"));
const base = url + "/storage/v1/";
const bucket = "dojomath-races-v1";
const headers = { apikey: key, Authorization: "Bearer " + key, "Content-Type": "application/json" };
const info = await fetch(base + "bucket/" + bucket, { headers, redirect: "error" });
assert.ok(info.ok && (await info.json()).public === false, "Vérifier le dossier privé");
const path = bucket + "/config/drive.json";
const res = await fetch(base + "object/" + path, {
  method: "POST", headers: { ...headers, "x-upsert": "true" },
  body: JSON.stringify({ fingerprint }), redirect: "error",
});
assert.ok(res.ok, "Association impossible");
const check = await fetch(base + "object/authenticated/" + path, { headers, redirect: "error" });
assert.ok(check.ok && (await check.json()).fingerprint === fingerprint);
console.log("Empreinte enregistrée dans le stockage privé.");
