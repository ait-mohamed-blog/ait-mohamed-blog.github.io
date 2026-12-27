/**
 * Discussion et commentaires du blog, sans compte pour les visiteurs.
 * À coller dans une feuille Google : Extensions > Apps Script. Voir README.md.
 * Chaque message devient une ligne de l'onglet « Messages ».
 * Colonne « status » : approved (visible), pending (en attente), private (pour l'auteur seul), hidden (retiré).
 *
 * @OnlyCurrentDoc
 */
const SHEET = 'Messages';
const HEAD = ['id', 'date', 'post', 'parent', 'topic', 'name', 'email', 'text', 'status', 'author'];
const SITE = 'https://ait-mohamed-blog.github.io/';
const NOTIFY = true;           // recevoir un courriel à chaque message
const MAX_PER_10_MIN = 20;     // limite globale contre le pourriel

function sheet_() {
  const book = SpreadsheetApp.getActive();
  let s = book.getSheetByName(SHEET);
  if (!s) {
    s = book.insertSheet(SHEET);
    s.getRange('A:J').setNumberFormat('@');
    s.appendRow(HEAD);
    s.setFrozenRows(1);
  }
  return s;
}

// Clé de l'auteur : elle marque ses réponses et lui permet de retirer un message depuis le blog.
function key_() {
  const p = PropertiesService.getScriptProperties();
  let k = p.getProperty('AUTHOR_KEY');
  if (!k) { k = Utilities.getUuid().replace(/-/g, '') + Utilities.getUuid().replace(/-/g, ''); p.setProperty('AUTHOR_KEY', k); }
  return k;
}

// À exécuter une fois depuis l'éditeur : crée l'onglet et envoie à l'auteur son lien personnel.
function setup() {
  sheet_();
  MailApp.sendEmail(Session.getEffectiveUser().getEmail(), 'Blog : votre lien d’auteur',
    'Ouvrez ce lien une fois dans votre navigateur. Vos réponses porteront ensuite la mention « Author », et vous pourrez retirer un message.\nNe le partagez pas.\n\n' + SITE + 'discussion.html#author=' + key_());
}

// Jamais d'adresse courriel dans ce que voient les visiteurs.
function visible_() {
  return sheet_().getDataRange().getValues().slice(1)
    .filter(r => String(r[8]).trim().toLowerCase() === 'approved')
    .map(r => ({ id: String(r[0]), date: String(r[1]), post: String(r[2]), parent: String(r[3]), topic: unsafe_(r[4]), name: unsafe_(r[5]), text: unsafe_(r[7]), author: String(r[9]) === 'yes' }));
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

function doGet(e) {
  const q = (e && e.parameter) || {}, all = visible_();
  if (q.post) return json_({ comments: all.filter(c => c.post === q.post) });
  if (q.recent) return json_({ comments: all.slice(-Math.min(20, Number(q.recent) || 8)).reverse() });
  if (q.counts) return json_({ counts: all.reduce((n, c) => { n[c.post] = (n[c.post] || 0) + 1; return n; }, {}) });
  return json_({ ok: true });
}

// Une cellule qui commence par = + - @ serait lue comme une formule.
function safe_(s) { return /^[=+\-@\t\r]/.test(s) ? "'" + s : s; }
function unsafe_(s) { return String(s).replace(/^'(?=[=+\-@\t\r])/, ''); }

function hide_(id) {
  const s = sheet_(), rows = s.getDataRange().getValues();
  for (let i = 1; i < rows.length; i++) if (String(rows[i][0]) === id) { s.getRange(i + 1, 9).setValue('hidden'); return json_({ ok: true }); }
  return json_({ ok: false, error: 'not found' });
}

function doPost(e) {
  let c;
  try { c = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, error: 'bad request' }); }
  if (c.website) return json_({ ok: true, visible: false });   // piège à robots
  const author = Boolean(c.key) && String(c.key) === key_();
  if (c.action === 'hide') return author ? hide_(String(c.id || '')) : json_({ ok: false, error: 'not allowed' });

  const post = String(c.post || ''), parent = String(c.parent || '');
  const line = (v, n) => String(v || '').replace(/\s+/g, ' ').trim().slice(0, n);
  const topic = line(c.topic, 140), name = line(c.name, 60), text = String(c.text || '').trim().slice(0, 5000);
  const email = /^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]+$/.test(line(c.email, 120)) ? line(c.email, 120) : '';
  if (!/^[a-z0-9-]{1,120}$/.test(post) || !/^[a-z0-9-]{0,60}$/.test(parent) || !text) return json_({ ok: false, error: 'invalid' });
  if (post === 'discussion' && !parent && !topic) return json_({ ok: false, error: 'invalid' });

  // Tout paraît aussitôt, sauf les messages privés et ceux qui contiennent un lien.
  const link = /https?:|www\.|\[url|<a\s/i.test([topic, name, text].join(' '));
  const status = c.private && !author ? 'private' : link && !author ? 'pending' : 'approved';

  const lock = LockService.getScriptLock();
  if (!lock.tryLock(10000)) return json_({ ok: false, error: 'busy' });
  const id = Utilities.getUuid();
  try {
    if (!author) {
      const cache = CacheService.getScriptCache(), slot = 'n' + Math.floor(Date.now() / 600000), n = Number(cache.get(slot) || 0);
      if (n >= MAX_PER_10_MIN) return json_({ ok: false, error: 'too many' });
      cache.put(slot, String(n + 1), 600);
    }
    sheet_().appendRow([id, new Date().toISOString(), post, parent, safe_(topic), safe_(name), safe_(email), safe_(text), status, author ? 'yes' : '']);
  } finally { lock.releaseLock(); }

  if (NOTIFY && !author) {
    try {
      const page = SITE + (post === 'discussion' ? 'discussion.html' : 'posts/' + post + '.html') + '#comment-' + id;
      const mail = {
        to: Session.getEffectiveUser().getEmail(),
        subject: 'Blog : ' + (status === 'private' ? 'message privé' : status === 'pending' ? 'message à approuver' : 'nouveau message') + (topic ? ', ' + topic : ''),
        body: (name || 'Anonymous') + (email ? ' (' + email + ')' : '') + ' a écrit :\n\n' + text + '\n\n' +
          (status === 'approved' ? 'Voir et répondre sur le blog :\n' + page
            : status === 'pending' ? 'Ce message contient un lien. Pour le publier, écrivez « approved » dans la colonne status :\n' + SpreadsheetApp.getActive().getUrl()
            : email ? 'Ce message n’est pas publié. Répondez à ce courriel pour écrire à cette personne.' : 'Ce message n’est pas publié, et la personne n’a pas laissé d’adresse.'),
      };
      if (email) mail.replyTo = email;
      MailApp.sendEmail(mail);
    } catch (err) { /* le message est enregistré même si le courriel échoue */ }
  }
  return json_({ ok: true, visible: status === 'approved', status: status, id: id });
}
