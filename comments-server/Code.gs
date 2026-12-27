/**
 * Commentaires du blog, sans compte pour les visiteurs.
 * À coller dans une feuille Google : Extensions > Apps Script. Voir README.md.
 * Chaque commentaire devient une ligne de l'onglet « Comments ».
 * Il s'affiche sur le blog quand la colonne « status » contient « approved ».
 */
const SHEET = 'Comments';
const HEAD = ['id', 'date', 'post', 'parent', 'name', 'text', 'status'];
const NOTIFY = true;           // recevoir un courriel à chaque commentaire
const MAX_PER_10_MIN = 30;     // limite globale contre le pourriel

function sheet_() {
  const book = SpreadsheetApp.getActive();
  let s = book.getSheetByName(SHEET);
  if (!s) {
    s = book.insertSheet(SHEET);
    s.getRange('A:G').setNumberFormat('@');
    s.appendRow(HEAD);
    s.setFrozenRows(1);
  }
  return s;
}

function approved_() {
  return sheet_().getDataRange().getValues().slice(1)
    .filter(r => String(r[6]).trim().toLowerCase() === 'approved')
    .map(r => ({ id: String(r[0]), date: String(r[1]), post: String(r[2]), parent: String(r[3]), name: unsafe_(r[4]), text: unsafe_(r[5]) }));
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  const q = (e && e.parameter) || {}, all = approved_();
  if (q.post) return json_({ comments: all.filter(c => c.post === q.post) });
  if (q.recent) return json_({ comments: all.slice(-Math.min(20, Number(q.recent) || 8)).reverse() });
  if (q.counts) return json_({ counts: all.reduce((n, c) => { n[c.post] = (n[c.post] || 0) + 1; return n; }, {}) });
  return json_({ ok: true });
}

// Une cellule qui commence par = + - @ serait lue comme une formule.
function safe_(s) { return /^[=+\-@\t\r]/.test(s) ? "'" + s : s; }
function unsafe_(s) { return String(s).replace(/^'(?=[=+\-@\t\r])/, ''); }

function doPost(e) {
  let c;
  try { c = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, error: 'bad request' }); }
  if (c.website) return json_({ ok: true, visible: false });   // piège à robots
  const post = String(c.post || ''), parent = String(c.parent || '');
  const name = String(c.name || '').trim().slice(0, 60), text = String(c.text || '').trim().slice(0, 5000);
  if (!/^[a-z0-9-]{1,120}$/.test(post) || !/^[a-z0-9-]{0,60}$/.test(parent) || !text) return json_({ ok: false, error: 'invalid' });

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return json_({ ok: false, error: 'busy' });
  try {
    const cache = CacheService.getScriptCache(), slot = 'n' + Math.floor(Date.now() / 600000), n = Number(cache.get(slot) || 0);
    if (n >= MAX_PER_10_MIN) return json_({ ok: false, error: 'too many' });
    cache.put(slot, String(n + 1), 600);
    sheet_().appendRow([Utilities.getUuid(), new Date().toISOString(), post, parent, safe_(name), safe_(text), 'pending']);
  } finally { lock.releaseLock(); }

  if (NOTIFY) {
    try {
      MailApp.sendEmail(Session.getEffectiveUser().getEmail(), 'Nouveau commentaire : ' + post,
        (name || 'Anonymous') + ' a écrit :\n\n' + text + '\n\nPour le publier, écrivez « approved » dans la colonne status :\n' + SpreadsheetApp.getActive().getUrl());
    } catch (err) { /* le commentaire est enregistré même si le courriel échoue */ }
  }
  return json_({ ok: true, visible: false });
}
