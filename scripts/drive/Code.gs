function installer() {
  const p = profil_();
  if (!p.getProperty("cle")) p.setProperty("cle", (Utilities.getUuid() + Utilities.getUuid()).replace(/-/g,""));
  const hash = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256,p.getProperty("cle"));
  console.log("Empreinte publique " + hash.map(b => ("0"+(b & 255).toString(16)).slice(-2)).join(""));
  if (!p.getProperty("dossier")) {
    const dossier = Drive.Files.create({name:"DojoMath - Bilans du jeu",mimeType:"application/vnd.google-apps.folder"});
    p.setProperty("dossier",dossier.id);
  }
  verifier_(p.getProperty("dossier"));
  if (!ScriptApp.getProjectTriggers().some(t => t.getHandlerFunction() === "synchroniser"))
    ScriptApp.newTrigger("synchroniser").timeBased().everyMinutes(15).create();
  console.log("Installation terminée");
}

function profil_() {
  if (Session.getEffectiveUser().getEmail() !== "dojomath.contact@gmail.com") throw Error("Compte incorrect");
  return PropertiesService.getUserProperties();
}

function verifier_(id) {
  const f = Drive.Files.get(id,{fields:"trashed,shared,ownedByMe"});
  if (f.trashed || f.shared !== false || !f.ownedByMe) throw Error("Accès au dossier privé à vérifier");
}

function site_(ids) {
  const options = {headers:{Authorization:"Bearer "+profil_().getProperty("cle")},followRedirects:false,muteHttpExceptions:true};
  if (ids) Object.assign(options,{method:"post",contentType:"application/json",payload:JSON.stringify({ids})});
  const r = UrlFetchApp.fetch("https://www.domaths.fr/api/races/export",options);
  if (r.getResponseCode() !== 200) throw Error("Connexion DojoMath " + r.getResponseCode());
  return JSON.parse(r.getContentText());
}

function synchroniser() {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(1000)) return;
  try {
    const folder = profil_().getProperty("dossier");
    verifier_(folder);
    const ids = [];
    for (const f of site_().files) {
      if (!/^[a-f0-9-]{36}_[a-f0-9-]{36}$/.test(f.id)) throw Error("Bilan incorrect");
      const q = "'"+folder+"' in parents and trashed=false and appProperties has { key='course' and value='"+f.id+"' }";
      const file = Drive.Files.list({q,fields:"files(id)"}).files[0];
      if (!file) {
        const doc = Utilities.newBlob(f.html,"text/html","bilan.html").getAs("application/pdf");
        const saved = Drive.Files.create({name:f.filename,parents:[folder],appProperties:{course:f.id}},doc);
        verifier_(saved.id);
      } else verifier_(file.id);
      ids.push(f.id);
    }
    if (ids.length) site_(ids);
    console.log("Bilans synchronisés " + ids.length);
  } finally { lock.releaseLock(); }
}
