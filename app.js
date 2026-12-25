// Boarding (folder chunk30): 49 lessons x 10 chunks, one study day = four steps:
// 1 เรียน (meet 20 new chunks: meaning, example, listen, say it after the voice)
// 2 พูด (Thai prompt -> say the English within 10 s, the mic checks it)
// 3 พิมพ์ (Thai prompt -> type the English)
// 4 ต่อประโยค (data/chains.js: a meeting or small-talk line that needs 2-3 learned chunks together).
// Every chunk has two review tracks, s (speak) and w (write), so a chunk you can say but not spell comes back for writing only.
// Every 7 study days: a 20-card check (10 spoken, 10 typed) that shows the trend. localStorage only; no server, no AI.

const KEY = "chunk30";
const GAPS = [1, 2, 4, 7, 15, 30]; // days until the next review, by box
const LESSONS = (window.DAYS || []).sort((a, b) => a.day - b.day);
const PER_DAY = 2;      // lessons per study day = 20 new chunks
const REVIEW_CAP = 50;  // most due cards in one sitting
const FAST_MS = 10000;  // said or typed within this counts as fluent
const JOB_START = "2027-02-01";
const $app = document.getElementById("app");

// ---------- storage ----------
const today = () => new Date().toLocaleDateString("sv-SE"); // YYYY-MM-DD, local time
const addDays = (d, n) => { const x = new Date(d + "T12:00:00"); x.setDate(x.getDate() + n); return x.toLocaleDateString("sv-SE"); };
const daysUntil = d => Math.round((new Date(d + "T12:00:00") - new Date(today() + "T12:00:00")) / 864e5);
const EMPTY = { learned: [], lastNewDate: "", studyDays: 0, cards: {}, log: {}, checks: [], time: {}, chains: {}, weeks: {}, qa: {}, badges: {}, intro: {}, yt: {}, td: {}, tdMine: [] }; // learned = lesson days, any order
function migrate(raw) {
  const s = Object.assign({}, EMPTY, raw || {});
  s.cards = { ...s.cards }; s.log = { ...s.log }; s.checks = [...(s.checks || [])]; s.learned = [...(s.learned || [])]; s.time = { ...(s.time || {}) }; s.chains = { ...(s.chains || {}) }; s.weeks = { ...(s.weeks || {}) }; s.qa = { ...(s.qa || {}) }; s.badges = { ...(s.badges || {}) }; s.intro = { ...(s.intro || {}) }; s.yt = { ...(s.yt || {}) };
  s.td = { ...(s.td || {}) }; s.tdMine = [...(s.tdMine || [])];
  // older saves kept only "lessons 1..dayDone learned"
  if (s.dayDone) { s.learned = [...new Set([...s.learned, ...Array.from({ length: s.dayDone }, (_, i) => i + 1)])]; delete s.dayDone; }
  // v2 cards had one track: copy it into both
  for (const [id, c] of Object.entries(s.cards)) {
    if (!c.s) { const t = { box: c.box || 0, due: c.due || today(), miss: c.miss || 0, n: 1 }; s.cards[id] = { s: { ...t }, w: { ...t } }; }
  }
  return s;
}
function load() {
  try { return migrate(JSON.parse(localStorage.getItem(KEY))); } catch { return migrate({}); }
}
let S = load();

// ---------- one copy of the progress on server.py, shared by laptop and phone ----------
// newest save wins; this device keeps working from localStorage when the server can't be reached
const urlKey = new URLSearchParams(location.search).get("k");
if (urlKey) { localStorage.setItem(KEY + ".k", urlKey); history.replaceState(null, "", location.pathname); }
const API = location.protocol.startsWith("http") && !location.hostname.endsWith("github.io") ? "api/progress" : null;
const apiHeaders = () => ({ "Content-Type": "application/json", "X-Key": localStorage.getItem(KEY + ".k") || "" });
let sync = API ? "wait" : "off"; // wait | ok | off
let pushTimer = null, screen = "home";
const hasData = x => x && (Object.keys(x.cards || {}).length || (x.learned || []).length);
function adopt(remote) { S = migrate(remote); localStorage.setItem(KEY, JSON.stringify(S)); }
async function push() {
  if (!API || sync === "off") return;
  try {
    const r = await fetch(API, { method: "PUT", headers: apiHeaders(), body: JSON.stringify(S) });
    if (r.status === 409) adopt(await r.json());
    sync = r.ok || r.status === 409 ? "ok" : "off";
  } catch { sync = "off"; }
}
async function pull() {
  if (!API) return false;
  try {
    const r = await fetch(API, { headers: apiHeaders(), cache: "no-store" });
    if (!r.ok) { sync = "off"; return false; }
    sync = "ok";
    const remote = await r.json();
    if ((remote.updated || 0) > (S.updated || 0) && hasData(remote)) { adopt(remote); return true; }
    if (hasData(S) && (S.updated || 0) >= (remote.updated || 0)) push();
    return false;
  } catch { sync = "off"; return false; }
}
const save = () => {
  S.updated = Date.now();
  localStorage.setItem(KEY, JSON.stringify(S));
  clearTimeout(pushTimer); pushTimer = setTimeout(push, 500);
};
const logToday = () => (S.log[today()] ||= {});

const ITEMS = {};
for (const d of LESSONS) d.items.forEach((it, i) => { ITEMS[`${d.day}-${i}`] = { ...it, id: `${d.day}-${i}`, day: d.day }; });
const lesson = n => LESSONS.find(d => d.day === n);
// step 4: joining learned chunks into one thing to say. A prompt opens once every chunk in it has been learned
const CHUNK_ID = Object.fromEntries(Object.values(ITEMS).map(it => [it.chunk.toLowerCase(), it.id]));
const CHAINS = (window.CHAINS || []).filter(c => c.use.every(u => CHUNK_ID[u.toLowerCase()]));
const INTROS = (window.INTRO || []).filter(c => c.use.every(u => CHUNK_ID[u.toLowerCase()]));
const CHAIN = Object.fromEntries([...CHAINS, ...INTROS].map(c => [c.id, c])); // intro lines use the same card as chains
const openIntro = () => INTROS.filter(c => c.use.every(u => S.cards[CHUNK_ID[u.toLowerCase()]]));
const introSession = () => run(openIntro().map(c => ({ t: "chain", id: c.id })), { kind: "intro" });
const CHAIN_N = 5;
const openChains = () => CHAINS.filter(c => c.use.every(u => S.cards[CHUNK_ID[u.toLowerCase()]]));
function pickChains(n = CHAIN_N) {
  const recent = S.learned.slice(-PER_DAY);
  const score = c => { const r = S.chains[c.id];
    return [r ? (r.ok ? 2 : 1) : 0, c.use.some(u => recent.includes(ITEMS[CHUNK_ID[u.toLowerCase()]].day)) ? 0 : 1, r?.last || ""]; };
  const order = openChains().map(c => [c, score(c)]).sort((a, b) => a[1][0] - b[1][0] || a[1][1] - b[1][1] || a[1][2].localeCompare(b[1][2])).map(([c]) => c);
  // mix the two kinds, meetings first: meet, talk, meet, talk, meet
  const q = { meet: order.filter(c => c.kind === "meet"), talk: order.filter(c => c.kind === "talk") }, out = [];
  for (let i = 0; out.length < n && (q.meet.length || q.talk.length); i++) { const k = i % 2 ? "talk" : "meet"; const c = q[k].shift() || q[k === "meet" ? "talk" : "meet"].shift(); out.push(c.id); }
  return out;
}
// every form of each chunk that counts: the chunk itself, its `also` forms and its short form
const chainForms = c => c.use.map(u => { const it = ITEMS[CHUNK_ID[u.toLowerCase()]]; return [it.chunk, ...(it.also || []), ...(it.short ? [it.short] : [])]; });
function chainModel(c) {
  let h = esc(c.en);
  for (const u of c.use) h = h.replace(new RegExp("(^|[^A-Za-z])(" + esc(u).replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?![A-Za-z])", "i"), "$1<mark>$2</mark>");
  return h;
}
// "ถามตอบ": a question is open once one of its two answers is made only of learned chunks
const QA = (window.QA || []).filter(q => q.a.every(a => a.use.every(u => CHUNK_ID[u.toLowerCase()])));
const QAI = Object.fromEntries(QA.map(q => [q.id, q]));
const KIND_TH = { talk: "คุยเล่น", meet: "ประชุม", line: "หน้างาน", first: "วันแรก" };
const QA_N = 10, QA_MS = 8000; // answer starts within 8 s of the question = no freezing
const answerLearned = a => a.use.every(u => S.cards[CHUNK_ID[u.toLowerCase()]]);
const openQA = () => QA.filter(q => q.a.some(answerLearned));
function pickQA(n = QA_N) {
  const rank = q => { const r = S.qa[q.id]; return r ? (r.ok ? 2 : 1) : 0; };
  return shuffle(openQA()).sort((a, b) => rank(a) - rank(b) || (S.qa[a.id]?.last || "").localeCompare(S.qa[b.id]?.last || "")).slice(0, n).map(q => q.id);
}
const qaSession = () => run(pickQA().map(id => ({ t: "qa", id })), { kind: "qa" });
// "การ์ดถามตอบ": the same questions as flashcards, question on the front, the two answers on the back
const qfSession = () => run(pickQA(15).map(id => ({ t: "qf", id })), { kind: "qflash" });
const chainSession = () => run(pickChains().map(id => ({ t: "chain", id })), { kind: "chain" });
// ---------- passport badges: worked out from the progress itself, saved once earned (with the date) ----------
const longestStreak = () => {
  const days = Object.keys(S.log).filter(d => Object.values(S.log[d]).some(Boolean)).sort();
  let best = 0, run = 0, prev = null;
  for (const d of days) { run = prev && Math.round((new Date(d) - new Date(prev)) / 864e5) === 1 ? run + 1 : 1; best = Math.max(best, run); prev = d; }
  return best;
};
const hoursFlown = () => Object.values(S.time).reduce((a, b) => a + b, 0) / 3600;
const okCount = o => Object.values(o).filter(r => r.ok).length;
const BADGES = [
  { id: "B01", name: "ขึ้นเครื่อง", how: "เรียนครบ 1 บท", have: () => S.learned.length, need: 1 },
  { id: "B02", name: "สัปดาห์แรก", how: "เรียนครบ 7 บท", have: () => S.learned.length, need: 7 },
  { id: "B03", name: "ครึ่งทาง", how: `เรียนครบ ${Math.ceil(LESSONS.length / 2)} บท`, have: () => S.learned.length, need: Math.ceil(LESSONS.length / 2) },
  { id: "B04", name: "ถึงโตรอนโต", how: `เรียนครบทุกบท (${LESSONS.length})`, have: () => S.learned.length, need: LESSONS.length },
  { id: "B05", name: "100 chunk", how: "ได้เรียน chunk 100 ตัว", have: () => Object.keys(S.cards).length, need: 100 },
  { id: "B06", name: "300 chunk", how: "ได้เรียน chunk 300 ตัว", have: () => Object.keys(S.cards).length, need: 300 },
  { id: "B07", name: "ติด 3 วัน", how: "เรียนติดกัน 3 วัน", have: longestStreak, need: 3 },
  { id: "B08", name: "ติด 7 วัน", how: "เรียนติดกัน 7 วัน", have: longestStreak, need: 7 },
  { id: "B09", name: "ติด 21 วัน", how: "เรียนติดกัน 21 วัน", have: longestStreak, need: 21 },
  { id: "B10", name: "บิน 1 ชม.", how: "ชั่วโมงบินรวม 1 ชม.", have: hoursFlown, need: 1 },
  { id: "B11", name: "บิน 10 ชม.", how: "ชั่วโมงบินรวม 10 ชม.", have: hoursFlown, need: 10 },
  { id: "B12", name: "ถามตอบ 25", how: "ตอบถูก 25 คำถามในโหมดจับเวลา", have: () => okCount(S.qa), need: 25 },
  { id: "B13", name: "ถามตอบ 80", how: "ตอบถูก 80 คำถามในโหมดจับเวลา", have: () => okCount(S.qa), need: 80 },
  { id: "B14", name: "ต่อประโยค 20", how: "ต่อประโยคถูก 20 เรื่อง", have: () => okCount(S.chains), need: 20 },
  { id: "B15", name: "สอบเต็มร้อย", how: "สอบสัปดาห์ได้ 100%", have: () => Math.max(0, ...Object.values(S.weeks).map(w => w.best)), need: 100, pct: true },
  { id: "B16", name: "ผ่านทุกสัปดาห์", how: "สอบทุกสัปดาห์ผ่าน 80% ขึ้นไป", have: () => WEEKS.filter(w => (S.weeks[w[0]]?.best || 0) >= 80).length, get need() { return WEEKS.length; } },
  { id: "B17", name: "แนะนำตัวได้", how: "เขียนบทแนะนำตัวครบทุกบรรทัด", have: () => INTROS.filter(c => S.intro[c.id]).length, get need() { return INTROS.length; } },
];
// add the ones just reached; returns their ids so the screens can celebrate
function checkBadges() {
  const fresh = BADGES.filter(b => !S.badges[b.id] && b.have() >= b.need).map(b => b.id);
  fresh.forEach(id => (S.badges[id] = today()));
  if (fresh.length) save();
  justEarned = [...justEarned, ...fresh];
  return fresh;
}
let justEarned = [];
function badgesHtml() {
  const got = BADGES.filter(b => S.badges[b.id]).length;
  const items = BADGES.map(b => {
    if (S.badges[b.id]) return `<li class="visa badge${justEarned.includes(b.id) ? " fresh now" : ""}" title="${esc(b.how)}"><b>${b.id}</b><strong>${esc(b.name)}</strong><small>${esc(S.badges[b.id].slice(5).replace("-", "/"))}</small></li>`;
    const have = Math.min(b.need, Math.floor(b.have())), p = b.pct ? `${have}%` : `${have}/${b.need}`;
    return `<li class="visa-empty badge" title="${esc(b.how)}"><b>${b.id}</b><strong>${esc(b.name)}</strong><small>${esc(b.how)} <span class="cnt">${p}</span></small></li>`;
  }).join("");
  return `<section class="wrap badges"><div class="lessons-head"><h2>ตราสะสม <small><span class="cnt">${got}/${BADGES.length}</span> ทำตามเงื่อนไขแล้วตราจะประทับเอง</small></h2></div><ol class="passport badge-grid">${items}</ol></section>`;
}
const dueIds = tr => Object.entries(S.cards).filter(([id, c]) => ITEMS[id] && c[tr].due <= today())
  .sort((a, b) => a[1][tr].due.localeCompare(b[1][tr].due) || a[1][tr].box - b[1][tr].box).map(([id]) => id);
const known = tr => Object.values(S.cards).filter(c => c[tr].box >= 3).length;
const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// ---------- text checking ----------
const CONTRACTIONS = [
  [/\bcan't\b/g, "cannot"], [/\bwon't\b/g, "will not"], [/\bi'm\b/g, "i am"], [/\blet's\b/g, "let us"],
  [/\b(it|that|what|there|here|he|she|who|how|where)'s\b/g, "$1 is"],
  [/n't\b/g, " not"], [/'re\b/g, " are"], [/'ll\b/g, " will"], [/'ve\b/g, " have"], [/'d\b/g, " would"],
  [/\bim\b/g, "i am"], [/\b(do|does|did|is|are|was|were|have|has|could|would|should)nt\b/g, "$1 not"], [/\bcant\b/g, "cannot"],
  [/\bgonna\b/g, "going to"], [/\bwanna\b/g, "want to"], [/\bok\b/g, "okay"],
];
function norm(s) {
  s = s.toLowerCase().replace(/[‘’`´]/g, "'");
  for (const [re, to] of CONTRACTIONS) s = s.replace(re, to);
  return s.replace(/[^a-z0-9' ]+/g, " ").replace(/\s+/g, " ").trim();
}
const words = s => norm(s).split(" ").filter(Boolean);
// the same without contractions expanded, apostrophes dropped: "hows it going" = "How's it going?"
const loose = s => s.toLowerCase().replace(/['‘’`´]/g, "").replace(/[^a-z0-9 ]+/g, " ").replace(/\s+/g, " ").trim();
const has = (a, b) => ` ${a} `.includes(` ${b} `);

// exact = a model answer; full = own sentence around the chunk; short = little more than the chunk; no = chunk missing
function judge(item, typed) {
  const t = norm(typed);
  if (!t) return "no";
  const l = loose(typed);
  // `also`: other forms of the chunk that count too, e.g. "by the way" for "btw" (people say the long form)
  const also = [...(item.also || []), ...(item.short ? [item.short] : [])];
  const re = new RegExp("\\b" + item.chunk.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "\\b", "i");
  const models = [item.en, ...(item.alts || [])].flatMap(m => [m, ...also.map(a => m.replace(re, a))]);
  if (models.some(a => norm(a) === t || loose(a) === l)) return "exact";
  const hit = [item.chunk, ...also].find(f => has(t, norm(f)) || has(l, loose(f)));
  if (hit) return words(typed).length <= words(hit).length + 1 ? "short" : "full";
  return "no";
}

// marks the chunk in the model sentence, and underlines model words the learner left out
function modelHtml(item, typed) {
  const have = new Set([...words(typed || ""), ...loose(typed || "").split(" ")]);
  const chunk = words(item.chunk);
  const toks = item.en.split(/(\s+)/);
  const norms = toks.map(w => (w.trim() ? words(w).join(" ") : ""));
  const wi = []; toks.forEach((w, i) => { if (w.trim()) wi.push(i); });
  let start = -1;
  for (let k = 0; k < wi.length && start < 0; k++) {
    const joined = wi.slice(k).map(i => norms[i]).join(" ");
    if (joined === chunk.join(" ") || joined.startsWith(chunk.join(" ") + " ")) start = k;
  }
  let span = 0;
  if (start >= 0) { let n = 0; for (let k = start; k < wi.length && n < chunk.length; k++) { n += norms[wi[k]].split(" ").length; span++; } }
  const inChunk = new Set(start >= 0 ? wi.slice(start, start + span) : []);
  let out = "";
  toks.forEach((w, i) => {
    if (!w.trim()) { out += w; return; }
    let h = esc(w);
    if (typed != null && norms[i] && !have.has(loose(w)) && !norms[i].split(" ").every(x => have.has(x))) h = `<span class="miss">${h}</span>`;
    out += inChunk.has(i) ? `<mark>${h}</mark>` : h;
  });
  return out.replace(/<\/mark>(\s+)<mark>/g, "$1");
}

function hintText(item) {
  return item.en.split(" ").map(w => w.replace(/[A-Za-z]/g, (c, i) => (i === 0 || !/[A-Za-z]/.test(w[i - 1] || "") ? c : "_"))).join(" ");
}

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// ---------- voice ----------
let voice = null;
function pickVoice() {
  const vs = speechSynthesis.getVoices().filter(v => v.lang && v.lang.startsWith("en"));
  const like = ["Samantha", "Google US English", "Ava", "Allison", "Alex", "Microsoft Aria", "Microsoft Jenny"];
  voice = like.map(n => vs.find(v => v.name.includes(n))).find(Boolean) || vs.find(v => v.lang === "en-US") || vs[0] || null;
}
if ("speechSynthesis" in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }
let sayTimer = 0;
function say(text, slow) {
  if (!("speechSynthesis" in window)) return;
  // cancel() straight followed by speak() makes Chrome/Safari stall when cards are flipped fast:
  // cancel now, speak once the user has paused for a moment
  clearTimeout(sayTimer);
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  if (voice) u.voice = voice;
  u.lang = "en-US"; u.rate = slow ? 0.75 : 0.95;
  sayTimer = setTimeout(() => { if (speechSynthesis.paused) speechSynthesis.resume(); speechSynthesis.speak(u); }, 160);
  return u;
}

const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
let rec = null, micBroken = false;
// onText(text, final); onEnd(errorMessage?) — one utterance, ends by itself after a pause
function listen(onText, onEnd) {
  if (!Rec || micBroken) { onEnd(Rec ? "" : "ไมค์ใช้ไม่ได้ในเบราว์เซอร์นี้ ลองเปิดด้วย Chrome หรือ Safari"); return; }
  if (rec) { rec.stop(); return; }
  speechSynthesis.cancel();
  const r = rec = new Rec();
  r.lang = "en-US"; r.interimResults = true; r.maxAlternatives = 1;
  let text = "", err = "";
  r.onresult = e => { text = [...e.results].map(x => x[0].transcript).join(" "); onText(text, false); };
  r.onerror = e => {
    if (e.error === "not-allowed" || e.error === "service-not-allowed") { micBroken = true; err = "ยังไม่ได้อนุญาตไมค์ — เปิดผ่าน start.command แล้วกดอนุญาต"; }
  };
  r.onend = () => { if (rec === r) rec = null; onText(text, true); onEnd(err); };
  try { r.start(); } catch { rec = null; onEnd(""); }
}
const stopMic = () => { if (rec) { const r = rec; rec = null; try { r.abort(); } catch {} } };

function heardHtml(item, text, final) {
  const want = words(item.en), got = words(text);
  const html = got.map(w => (want.includes(w) ? esc(w) : `<span class="x">${esc(w)}</span>`)).join(" ");
  let msg = `ได้ยิน: ${html || "…"}`;
  if (final && got.length) {
    const hit = want.filter(w => got.includes(w)).length;
    msg += hit / want.length >= 0.8 ? ` — <b class="good">ชัดแล้ว</b>` : ` — ลองอีกที`;
  }
  return `<p class="heard">${msg}</p>`;
}

// ---------- spaced repetition ----------
// a chunk enters both tracks when it is learned, due the same day
function introduce(id) {
  if (S.cards[id]) return;
  const t = () => ({ box: 0, due: today(), miss: 0, n: 0 });
  S.cards[id] = { s: t(), w: t() };
  save();
}
// grade: good = up a box; ok = right but slow / hinted / chunk only, stays; miss = back to box 0
function grade(id, tr, g) {
  const t = S.cards[id][tr];
  const first = !t.n;
  t.n++;
  if (g === "miss") { t.box = 0; t.miss++; }
  else if (g === "good" && !first) t.box = Math.min(t.box + 1, GAPS.length - 1);
  t.due = addDays(today(), first || g === "miss" ? 1 : GAPS[t.box]);
  save();
}

// ---------- shared pieces ----------
const ICON = {
  trash: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 7h15M9.5 7V4.5h5V7M6.5 7l.8 12.5h9.4L17.5 7M10 11v5M14 11v5"/></svg>`,
  plane: `<svg viewBox="0 0 24 24" aria-hidden="true"><path class="fill" d="M21.5 12c0-.8-.7-1.4-1.5-1.4h-5.2L10 3H7.9l2.4 7.6H5.6L3.8 8.2H2.2l1.1 3.8-1.1 3.8h1.6l1.8-2.4h4.7L7.9 21H10l4.8-7.6H20c.8 0 1.5-.6 1.5-1.4z"/></svg>`,
  play: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/></svg>`,
  slow: `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="7.5"/><path d="M12 13V9M10 2.5h4"/></svg>`,
  mic: `<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>`,
  back: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>`,
  fwd: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>`,
  arrow: `<svg viewBox="0 0 48 12" aria-hidden="true"><path d="M0 6h44M38 1l6 5-6 5"/></svg>`,
};
// "(ทักใน Slack) เฮ้ ว่าไง" -> the situation as a small line above the sentence
function promptHtml(th) {
  const m = th.match(/^\(([^)]+)\)\s*(.+)$/);
  return m ? `<p class="context">${esc(m[1])}</p><h1 class="prompt">${esc(m[2])}</h1>` : `<h1 class="prompt">${esc(th)}</h1>`;
}
const pad = n => String(n).padStart(2, "0");
const stampHtml = kind => {
  const s = { ok: ["ถูก", "OK"], late: ["ช้า", "LATE"], short: ["เกือบ", "PART"], no: ["ผิด", "VOID"] }[kind];
  return `<div class="stamp stamp-${kind}"><b>${s[0]}</b><span>${s[1]}</span></div>`;
};
const topbar = right => `<header class="topbar"><div class="wrap"><span class="mark">Boarding</span><span class="top-right">${right}</span></div></header>`;
// the key strip doubles as buttons: a tap sends the same key, so phones and mouse users get every action
const KEYMAP = { "Space": " ", "4": "4", "Enter": "Enter", "Tab": "Tab", "Esc": "Escape", "←": "ArrowLeft", "→ / Enter": "Enter", "→": "ArrowRight", "R": "r", "S": "s", "M": "m", "Y": "y", "1": "1", "2": "2", "3": "3" };
const keysRow = list => `<footer class="keys">${list.map(([k, t]) => KEYMAP[k]
  ? `<button type="button" data-key="${KEYMAP[k]}"><kbd>${k}</kbd>${t}</button>`
  : `<span><kbd>${k}</kbd>${t}</span>`).join("")}</footer>`;
document.addEventListener("click", e => {
  const b = e.target.closest("[data-key]");
  if (b) onKey({ key: b.dataset.key, preventDefault() {} });
});

const stats = () => `<span class="lbl">วันที่เรียน</span> <b>${S.studyDays}</b><i></i><b>${Object.keys(S.cards).length}</b> / ${Object.keys(ITEMS).length} chunk<i></i><span class="lbl">พูดได้แน่น <b>${known("s")}</b></span><i></i><span class="lbl">เขียนได้แน่น <b>${known("w")}</b></span>`;
const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);
const checkDue = () => Object.keys(S.cards).length >= 20 && S.studyDays >= 7 * (S.checks.length + 1);

// screen readers: say the result of an answer, and keep the tab title in step with the screen
const SAY = { ok: "ถูก", late: "ถูก แต่ช้า", short: "เกือบถูก", no: "ผิด", mine: "นับว่าถูก" };
const announce = kind => { const el = document.getElementById("live"); if (!el) return; el.textContent = ""; setTimeout(() => (el.textContent = SAY[kind] || kind), 40); };
const TITLES = { learn: "เรียน", speak: "ขั้น 2 พูด", write: "ขั้น 3 พิมพ์", chain: "ขั้น 4 ต่อประโยค", qa: "ฝึกถามตอบ", qflash: "การ์ดถามตอบ", intro: "แนะนำตัว", yflash: "การ์ดจาก YouTube", nums: "ฝึกตัวเลขและเดือน", tdnew: "เรียนคำใหม่ Test Dev", tdrev: "การ์ด Test Dev", tdquiz: "ทดสอบ Test Dev", flash: "แฟลชการ์ด", quiz: "แบบทดสอบ", wtest: "สอบสัปดาห์", check: "วัดผล", drill: "ฝึกใบที่พลาด" };
const setTitle = t => (document.title = t ? `${t} · Boarding` : "Boarding");

// legs the learner put off for later today (not at a good spot to speak, say). Per device, resets each day.
const skipSet = () => { try { const o = JSON.parse(localStorage.getItem(KEY + ".skip")); return new Set(o && o.d === today() ? o.legs : []); } catch { return new Set(); } };
const setSkip = (no, on) => { const k = skipSet(); on ? k.add(no) : k.delete(no); localStorage.setItem(KEY + ".skip", JSON.stringify({ d: today(), legs: [...k] })); };

// ---------- home: today's ticket, three legs ----------
// ---------- the flight: each lesson learned flies the plane on, from Bangkok around the world to Toronto (Celestica's home) ----------
const STOPS = [
  ["BKK", "กรุงเทพ", 0, 0], ["SIN", "สิงคโปร์", 4, 1430], ["HKG", "ฮ่องกง", 8, 2580], ["NRT", "โตเกียว", 12, 2950],
  ["SYD", "ซิดนีย์", 16, 7800], ["AKL", "โอ๊คแลนด์", 20, 2160], ["HNL", "ฮอนโนลูลู", 24, 7080], ["SFO", "ซานฟรานซิสโก", 28, 3850],
  ["JFK", "นิวยอร์ก", 32, 4150], ["LHR", "ลอนดอน", 36, 5540], ["DUB", "ดับลิน", 40, 450], ["KEF", "เรคยาวิก", 44, 1500], ["YYZ", "โตรอนโต", 49, 4400],
].map(([code, city, at, km]) => ({ code, city, at, km }));
STOPS.at(-1).at = LESSONS.length;
// where the plane is for n lessons learned: leg index + fraction, as a 0..1 share of the whole route
function flight(n) {
  let i = 0; while (i < STOPS.length - 2 && n >= STOPS[i + 1].at) i++;
  const a = STOPS[i], b = STOPS[i + 1];
  const f = Math.min(1, Math.max(0, (n - a.at) / (b.at - a.at)));
  const km = STOPS.slice(1, i + 1).reduce((t, s) => t + s.km, 0) + f * b.km;
  return { i, f, km: Math.round(km), x: (i + f) / (STOPS.length - 1), reached: STOPS.filter(s => n >= s.at).length - 1, next: f < 1 ? b : null };
}
// study time: active time inside sessions, gaps over 2 minutes don't count
let lastAct = null, runSec = 0;
function act() {
  const now = Date.now();
  if (lastAct && document.visibilityState === "visible") {
    const sec = Math.round(Math.min(now - lastAct, 120000) / 1000);
    S.time[today()] = (S.time[today()] || 0) + sec; runSec += sec;
  }
  lastAct = now;
}
document.addEventListener("keydown", () => { if (screen === "run") act(); }, true);
document.addEventListener("pointerdown", () => { if (screen === "run") act(); }, true);
document.addEventListener("visibilitychange", () => { if (screen === "run") { if (document.visibilityState === "visible") lastAct = Date.now(); else act(); } });
// the day's target: an hour of study, and enough new lessons to finish the course before the job starts
const GOAL_MIN = 60;
function dayGoal() {
  const left = LESSONS.length - S.learned.length, doneToday = (S.log[today()]?.lessons || []).length;
  const days = Math.max(1, daysUntil(JOB_START));
  const lessons = Math.min(left + doneToday, Math.max(PER_DAY, Math.ceil((left + doneToday) / days)));
  return { min: Math.round((S.time[today()] || 0) / 60), lessons, doneToday };
}
// a cockpit-style dial: outer ring = minutes today, inner ring = lessons today
function gaugeHtml() {
  const g = dayGoal();
  const R1 = 47, R2 = 36, C1 = 2 * Math.PI * R1, C2 = 2 * Math.PI * R2;
  const f1 = Math.min(1, g.min / GOAL_MIN), f2 = g.lessons ? Math.min(1, g.doneToday / g.lessons) : 1;
  const ticks = Array.from({ length: 60 }, (_, i) => { const a = i / 60 * 2 * Math.PI, r0 = i % 5 ? 53.5 : 51.5;
    return `<line x1="${60 + r0 * Math.sin(a)}" y1="${60 - r0 * Math.cos(a)}" x2="${60 + 56 * Math.sin(a)}" y2="${60 - 56 * Math.cos(a)}"/>`; }).join("");
  const full = f1 >= 1 && f2 >= 1;
  return `<figure class="gauge${full ? " full" : ""}" aria-label="เป้าวันนี้: เรียน ${g.min} จาก ${GOAL_MIN} นาที, ${g.doneToday} จาก ${g.lessons} บท">
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <circle class="face" cx="60" cy="60" r="58"/>
        <g class="ticks">${ticks}</g>
        <circle class="track" cx="60" cy="60" r="${R1}"/><circle class="track" cx="60" cy="60" r="${R2}"/>
        <circle class="arc time" cx="60" cy="60" r="${R1}" stroke-dasharray="${C1}" stroke-dashoffset="${C1}" data-off="${C1 * (1 - f1)}"/>
        <circle class="arc les" cx="60" cy="60" r="${R2}" stroke-dasharray="${C2}" stroke-dashoffset="${C2}" data-off="${C2 * (1 - f2)}"/>
      </svg>
      <div class="gauge-read"><b>${g.min}</b><small>/${GOAL_MIN} นาที</small><span>บท ${g.doneToday}/${g.lessons}</span></div>
      <figcaption>${full ? "ครบเป้าวันนี้แล้ว" : `เป้าวันนี้ <b>1 ชม.</b> และ <b>${g.lessons} บท</b>`}</figcaption>
    </figure>`;
}
const hm = sec => { const m = Math.round(sec / 60); return m < 60 ? `${m} นาที` : `${Math.floor(m / 60)} ชม. ${m % 60 ? `${m % 60} นาที` : ""}`.trim(); };
// label side for each city code on the map, so close neighbours (LHR/DUB, JFK/YYZ) don't collide
const LABEL = { BKK: "w", SIN: "s", HKG: "n", NRT: "n", SYD: "s", AKL: "s", HNL: "n", SFO: "w", JFK: "e", LHR: "e", DUB: "w", KEF: "n", YYZ: "nw" };
function flightHtml() {
  const W = window.WORLD; if (!W) return "";
  const n = S.learned.length, fl = flight(n);
  const seen = +(localStorage.getItem(KEY + ".flown") ?? n);
  const from = flight(Math.min(seen, n));
  const fresh = fl.reached > from.reached ? STOPS[fl.reached] : null;
  const total = Object.values(S.time).reduce((a, b) => a + b, 0), todaySec = S.time[today()] || 0;
  const toGo = fl.next ? fl.next.at - n : 0;
  const msg = fresh ? `ถึง${fresh.city}แล้ว ได้ตราประทับดวงที่ ${fl.reached}` : fl.next ? `อีก ${toGo} บทถึง${fl.next.city}` : "ถึงโตรอนโตแล้ว บ้านใหญ่ของ Celestica พร้อมเริ่มงาน";
  const lbl = { n: [0, -10, "middle"], s: [0, 17, "middle"], e: [9, 4, "start"], w: [-9, 4, "end"], nw: [-7, -8, "end"] };
  const cities = STOPS.map((s, k) => {
    const [x, y] = W.pts[s.code], [dx, dy, anchor] = lbl[LABEL[s.code] || "n"];
    const st = k <= from.reached ? "done" : "";
    return `<g class="city ${st}${fl.next === s ? " next" : ""}" data-k="${k}" transform="translate(${x} ${y})"><title>${s.city}</title><circle r="4"/><text x="${dx}" y="${dy}" text-anchor="${anchor}">${s.code}</text></g>`;
  }).join("");
  const stamps = STOPS.slice(1).map((s, k) => k + 1 <= fl.reached
    ? `<li class="visa${s === fresh ? " fresh" : ""}"><b>${s.code}</b><small>${s.city}</small></li>`
    : `<li class="visa-empty${fl.next === s ? " next" : ""}"><b>${s.code}</b></li>`).join("");
  return `<section class="flight" aria-label="เส้นทางบิน">
      <div class="flight-head">
        <h2>เที่ยวบิน ${STOPS[0].code} <span class="route-arrow">${ICON.arrow}</span> ${STOPS.at(-1).code} <small>${esc(msg)}</small></h2>
        <dl class="flight-figs">
          <div><dt>ชั่วโมงบิน</dt><dd>${total ? hm(total) : "0 นาที"}</dd></div>
          <div><dt>วันนี้</dt><dd>${hm(todaySec)}</dd></div>
          <div><dt>บินแล้ว</dt><dd>${fl.km.toLocaleString("en-US")} <small>กม.</small></dd></div>
        </dl>
      </div>
      <div class="flight-card">
        ${gaugeHtml()}
        <div class="flight-track"><svg class="world" viewBox="0 ${W.y} ${W.w} ${W.h}" role="img" aria-label="แผนที่เส้นทางบิน ${esc(msg)}">
                    <image href="assets/earth.jpg?v=1798166897" x="0" y="${W.y}" width="${W.w}" height="${W.h}" preserveAspectRatio="none"/>
          <path class="borders" d="${W.countries.map(c => c[1]).join("")}"/>
          ${W.legs.map(d => `<path class="leg" d="${d}"/>`).join("")}
          ${W.legs.map(d => `<path class="trail" d="${d}"/>`).join("")}
          ${cities}
          <g class="plane"><path transform="translate(-12 -12)" d="M21.5 12c0-.8-.7-1.4-1.5-1.4h-5.2L10 3H7.9l2.4 7.6H5.6L3.8 8.2H2.2l1.1 3.8-1.1 3.8h1.6l1.8-2.4h4.7L7.9 21H10l4.8-7.6H20c.8 0 1.5-.6 1.5-1.4z"/></g>
        </svg></div>
        <ol class="passport" aria-label="ตราประทับ">${stamps}</ol>
      </div>
    </section>`;
}
// fly the plane along the great-circle legs from where this device last saw it to where it is now
function flyPlane() {
  const svg = document.querySelector(".flight .world"); if (!svg) return;
  const n = S.learned.length;
  const seen = +(localStorage.getItem(KEY + ".flown") ?? n);
  localStorage.setItem(KEY + ".flown", n);
  const pos = k => { const f = flight(k); return f.i + f.f; };
  const p0 = pos(Math.min(seen, n)), p1 = pos(n);
  const trails = [...svg.querySelectorAll(".trail")], lens = trails.map(t => t.getTotalLength());
  const plane = svg.querySelector(".plane"), cities = svg.querySelectorAll(".city");
  const draw = p => {
    trails.forEach((t, k) => { const f = Math.min(1, Math.max(0, p - k)); t.style.strokeDasharray = `${f * lens[k]} ${lens[k] + 1}`; });
    const k = Math.min(trails.length - 1, Math.floor(p)), f = p - k, L = lens[k];
    const a = trails[k].getPointAtLength(Math.min(L, f * L)), b = trails[k].getPointAtLength(Math.min(L, f * L + 1));
    const back = f * L + 1 > L ? trails[k].getPointAtLength(Math.max(0, L - 1)) : null;
    const ang = back ? Math.atan2(a.y - back.y, a.x - back.x) : Math.atan2(b.y - a.y, b.x - a.x);
    plane.setAttribute("transform", `translate(${a.x} ${a.y}) rotate(${ang * 180 / Math.PI})`);
    cities.forEach(c => c.classList.toggle("done", +c.dataset.k <= p + 1e-6));
  };
  draw(p0);
  requestAnimationFrame(() => requestAnimationFrame(() => document.querySelectorAll(".gauge .arc").forEach(a => a.style.strokeDashoffset = a.dataset.off)));
  const track = svg.parentElement;
  if (track.scrollWidth > track.clientWidth) {
    const box = plane.getBoundingClientRect(), tb = track.getBoundingClientRect();
    track.scrollLeft += box.left - tb.left - track.clientWidth / 2;
  }
  if (p1 <= p0 || matchMedia("(prefers-reduced-motion: reduce)").matches) return draw(p1);
  const t0 = performance.now(), dur = Math.min(2600, 900 + (p1 - p0) * 900);
  const step = now => { const t = Math.min(1, (now - t0) / dur); draw(p0 + (p1 - p0) * (1 - Math.pow(1 - t, 3))); if (t < 1) requestAnimationFrame(step); };
  setTimeout(() => requestAnimationFrame(step), 350);
}

function home() {
  if (subject() === "td") return tdHome();
  setTitle("");
  stopMic();
  screen = "home";
  const isLearned = d => S.learned.includes(d);
  const nextLessons = LESSONS.filter(d => !isLearned(d.day)).slice(0, PER_DAY);
  const allLearned = !nextLessons.length;
  const learnedToday = S.lastNewDate === today();
  const range = nextLessons.length > 1 ? `${nextLessons[0].day}${nextLessons[1].day === nextLessons[0].day + 1 ? "–" : ", "}${nextLessons[1].day}` : `${nextLessons[0]?.day ?? ""}`;
  const newCount = nextLessons.reduce((n, d) => n + d.items.length, 0);
  const sDue = dueIds("s").length, wDue = dueIds("w").length;
  const log = S.log[today()] || {};

  // each leg: what it is, how many cards, and whether it is done / next / waiting
  const learnDone = allLearned || learnedToday;
  const legs = [
    { no: 1, name: "เรียน", what: learnDone ? (allLearned ? `ครบ ${LESSONS.length} บทแล้ว` : `บท ${S.lastLessons || "วันนี้"} เรียนแล้ว`) : `chunk ใหม่ ความหมาย ตัวอย่าง ฟัง พูดตาม`,
      qty: learnDone ? 0 : newCount, done: learnDone, min: Math.round(newCount * 0.4),
      go: () => learnSession(nextLessons.map(d => d.day)) },
    { no: 2, name: "พูด", what: "เห็นไทย พูดอังกฤษภายใน 10 วิ ไมค์ตรวจ",
      qty: Math.min(sDue + (learnDone ? 0 : newCount), REVIEW_CAP), done: learnDone && sDue === 0,
      go: () => speakSession() },
    { no: 3, name: "พิมพ์", what: "เห็นไทย พิมพ์ประโยคเต็ม ตรวจคำที่ขาด",
      qty: Math.min(wDue + (learnDone ? 0 : newCount), REVIEW_CAP), done: learnDone && wDue === 0,
      go: () => writeSession() },
    { no: 4, name: "ต่อประโยค", what: "เอา chunk ที่เรียนแล้วมาพูดต่อกันเป็นท่อน ประชุมและคุยทั่วไป",
      qty: Math.min(CHAIN_N, openChains().length), done: !!log.chain || (learnDone && !openChains().length),
      go: () => chainSession() },
  ];
  legs[1].min = Math.ceil(legs[1].qty * 0.3); legs[2].min = Math.ceil(legs[2].qty * 0.5); legs[3].min = legs[3].qty;
  const skips = skipSet();
  // nothing to practise yet (today's new cards only exist once lesson 1 is done): wait for it
  const none = { 2: !sDue, 3: !wDue, 4: !openChains().length };
  legs.forEach(l => { l.wait = !l.done && !!none[l.no]; l.skipped = !l.done && !l.wait && skips.has(l.no); });
  const cur = legs.find(l => !l.done && !l.wait && !l.skipped), later = legs.filter(l => l.skipped);
  legs.forEach(l => (l.state = l.done ? "done" : l.wait ? "wait" : l === cur ? "now" : l.skipped ? "skip" : "open"));
  const allDone = !cur && !later.length;

  let title, note, btn, action;
  if (cur) {
    title = cur.no === 1 ? nextLessons.map(d => d.title) : cur.no === 2 ? ["พูดให้ทัน 10 วิ"] : cur.no === 3 ? ["พิมพ์ให้ครบประโยค"] : ["ต่อประโยคให้เป็นเรื่อง"];
    note = cur.no === 1 ? "ดูความหมาย ฟัง แล้วพูดตามทุกใบ ยังไม่ต้องจำให้ได้ ขั้นต่อไปจะได้ใช้จริง"
      : cur.no === 2 ? "พูดออกมาดังๆ ทั้งประโยค ไมค์จะฟังแล้วตรวจให้ ใบที่ยังพูดไม่ได้จะกลับมาอีกรอบ"
      : cur.no === 3 ? "พิมพ์ทั้งประโยคจากภาษาไทย ใบที่ผิดจะกลับมาให้พิมพ์อีกรอบ"
      : "เรื่องที่ต้องพูดจริงในประชุมและตอนคุยเล่น เอา chunk ที่เรียนไปแล้วหลายตัวมาต่อกัน พิมพ์หรือพูดก็ได้";
    btn = `เริ่ม${cur.name}`; action = cur.go;
  } else if (later.length) {
    title = [`พักไว้ ${later.length} ขั้น`]; note = "ขั้นที่ข้ามไว้ยังรออยู่ กลับมาทำตอนสะดวกได้เลย กดที่ขั้นนั้นหรือปุ่มด้านล่าง";
    btn = `ทำ${later[0].name}ที่พักไว้`; action = later[0].go;
  } else if (checkDue()) {
    title = [`วัดผลสัปดาห์ที่ ${S.checks.length + 1}`]; note = "พูด 10 ใบ พิมพ์ 10 ใบ สุ่มจากที่เรียนมา ไม่มีใบ้ ใช้ดูว่าเก่งขึ้นแค่ไหน";
    btn = "เริ่มวัดผล"; action = checkSession;
  } else {
    title = ["วันนี้ครบทุกขั้นแล้ว"]; note = allLearned ? "พรุ่งนี้มีใบถึงรอบให้ทวนอีก" : `พรุ่งนี้บท ${range} ถ้ายังไหว เรียนล่วงหน้าได้เลย`;
    btn = allLearned ? "" : `เรียนบท ${range} เลย`; action = allLearned ? null : legs[0].go;
  }

  const last = S.checks.at(-1), prev = S.checks.at(-2);
  const trend = (k, label) => last ? `<div class="trend"><span class="stub-label">${label}</span><b class="carbon">${last[k]}%</b>${prev ? `<small>${prev[k]}% ก่อนหน้า</small>` : ""}</div>` : "";
  const left = daysUntil(JOB_START);

  const leg = d => {
    const st = isLearned(d.day) ? "done" : !learnDone && nextLessons.some(n => n.day === d.day) ? "now" : "";
    return `<li class="${st}"><button data-lesson="${d.day}" title="${isLearned(d.day) ? "ดูบทนี้อีกรอบ" : "เรียนบทนี้"}"><span class="code">L${pad(d.day)}</span><span class="t">${esc(d.title)}</span>${st === "now" ? `<span class="st">วันนี้</span>` : ""}<span class="go-l">${isLearned(d.day) ? "ดูอีกรอบ" : "เรียน"}</span></button></li>`;
  };
  const weeks = WEEKS.map(([a, b, name]) => {
    const ds = LESSONS.filter(d => d.day >= a && d.day <= b);
    const n = ds.filter(d => isLearned(d.day)).length, t = S.weeks[a];
    const acts = `<div class="week-acts">
        <button class="btn-line small" data-wflash="${a}">แฟลชการ์ด ${weekAll(a).length} ใบ</button>
        ${n === ds.length ? `<button class="btn-line small${t ? "" : " strong"}" data-wtest="${a}">${t ? "สอบอีกรอบ" : "สอบสัปดาห์นี้"}</button>` : `<span class="week-note">เรียนครบ ${ds.length} บทแล้วสอบได้</span>`}
      </div>`;
    return `<section class="week"><h3><span>${name}</span><small>${t ? `<b class="score">สอบ ${t.last}%</b>${t.best > t.last ? ` สูงสุด ${t.best}%` : ""} ` : ""}<span class="cnt">${n}/${ds.length}</span></small></h3>${acts}<ol class="legs">${ds.map(leg).join("")}</ol></section>`;
  }).join("");

  $app.innerHTML = `${topbar(stats())}
    <main class="wrap home">
      ${subjectSwitch()}
      <section class="today">
        <article class="coupon">
          <div class="coupon-main">
            <div class="tabs"><div><span>วันที่</span><b>${S.studyDays + (learnedToday || allLearned ? 0 : 1)}</b></div><div><span>บทที่</span><b>${learnDone ? (allLearned ? "ทวน" : S.lastLessons || "–") : range}</b></div><div><span>ถึงรอบ</span><b>${sDue + wDue}</b></div></div>
            <h1 class="route">${title.map(esc).join(`<span class="route-arrow">${ICON.arrow}</span>`)}</h1>
            <p class="route-note">${esc(note)}</p>
            <ol class="itin">${legs.map(l => `
              <li class="leg-${l.state}"><button ${l.wait ? "disabled" : ""} data-leg="${l.no}">
                <span class="no">${l.no}</span>
                <span class="what"><b>${l.name}</b><small>${esc(l.what)}</small></span>
                <span class="qty">${l.done ? "เสร็จ" : l.wait ? "เรียนก่อน" : l.skipped ? "พักไว้" : `${l.qty} ${l.no === 4 ? "ข้อ" : "ใบ"} ราว ${Math.max(1, l.min)} นาที`}</span>
              </button>${l.done || l.wait ? "" : `<button class="later" data-skip="${l.no}" title="${l.skipped ? "เอาขั้นนี้กลับมาทำวันนี้" : "ข้ามไปก่อน เช่นตอนไม่สะดวกพูด แล้วกลับมาทำทีหลัง"}">${l.skipped ? "เอากลับมา" : "ไว้ทีหลัง"}</button>`}</li>`).join("")}</ol>
            <p class="itin-note">เลือกทำขั้นไหนก่อนก็ได้ ถ้าตอนนี้ไม่สะดวกพูด กด "ไว้ทีหลัง" ที่ขั้นนั้น แล้วกลับมาทำตอนสะดวก</p>
            ${btn ? `<div class="go-row"><button class="btn-primary" id="go">${btn}</button><span class="hint-key"><kbd>Enter</kbd></span>
              ${allDone && checkDue() && !allLearned ? `<button class="btn-line" id="ahead">เรียนบท ${range} เลย</button>` : ""}</div>` : ""}
          </div>
          <div class="coupon-stub">
            <span class="stub-label">${left > 0 ? "เริ่มงานในอีก" : "เริ่มงานแล้ว"}</span>
            <b class="carbon big">${Math.max(0, left)}</b>
            <span class="stub-label">วัน 1 ก.พ.</span>
            <div class="stub-rule"></div>
            ${last ? `${trend("speak", "พูดทัน 10 วิ")}${trend("write", "เขียนถูก")}` : `<span class="stub-label quiet">วัดผลครั้งแรกหลังเรียนครบ 7 วัน</span>`}
          </div>
        </article>
      </section>
      ${Object.keys(S.cards).length ? (() => { const miss = missedIds().length, rec = S.learned.slice(-PER_DAY); return `<section class="review">
        <div class="review-side">
          <div class="review-text"><h2>ทบทวน</h2><p>เรียนแล้วพรุ่งนี้อาจลืม สอบตัวเองสั้นๆ หรือพลิกการ์ดทวนทุกวัน ทั้งของที่เพิ่งเรียนและใบที่เคยพลาด</p></div>
          <div class="review-actions">
            <button class="btn-line" data-quiz="recent">สอบบทล่าสุด <small>บท ${rec.join(", ")}</small></button>
            <button class="btn-line" data-quiz="all">สอบสุ่ม 20 ข้อ <small>จากทุกบทที่เรียน</small></button>
            ${openQA().length ? `<button class="btn-line" id="qabtn">ฝึกถามตอบ <small>ฟังคำถาม ตอบให้ทันใน&nbsp;8&nbsp;วิ</small></button><button class="btn-line" id="qfbtn">การ์ดถามตอบ <small>อ่านคำถาม นึกคำตอบ แล้วพลิกดู</small></button>` : ""}
            <button class="btn-line" id="nmbtn">ตัวเลขและเดือน <small>แยก 13 กับ 30 ให้ออก เลขใหญ่ถึงล้าน ปี ราคา</small></button>
            <button class="btn-line" id="cfbtn">คำที่เขียนคล้ายกัน <small>cause/case, affect/effect ดูวิธีแยกแล้วฝึกเลือก</small></button>
            <button class="btn-line" id="ytbtn">จาก YouTube <small>${Object.keys(S.yt).length ? `คลังของคุณ ${Object.keys(S.yt).length} ใบ เพิ่มจากคลิปใหม่ได้` : "วางคำบรรยาย เลือกประโยคมาทำการ์ด"}</small></button>
            ${openIntro().length ? `<button class="btn-line" id="introbtn">แนะนำตัว <small>${openIntro().length === INTROS.length ? "เขียนบทแนะนำตัว 30 วินาทีของคุณเอง" : `เขียนบทของคุณ เปิดแล้ว ${openIntro().length}/${INTROS.length} บรรทัด`}</small></button>` : ""}
          </div>
        </div>
        <div class="deck" id="deck"></div>
      </section>`; })() : ""}
      ${flightHtml()}
      ${badgesHtml()}
      <section class="lessons">
        <div class="lessons-head">
          <h2>เส้นทาง ${LESSONS.length} บท <small>กดบทไหนก็ได้ เพื่อเรียนบทนั้นก่อน</small></h2>
          <span class="sync" id="sync"></span>
          <button class="btn-line" id="move">ย้ายความคืบหน้า</button>
          ${Object.keys(S.cards).length ? `<button class="btn-line" id="book">สมุด chunk <span class="cnt">${Object.keys(S.cards).length}</span></button>` : ""}
        </div>
        <div class="weeks">${weeks}</div>
      </section>
    </main>`;
  flyPlane(); justEarned = [];
  $app.querySelectorAll("[data-quiz]").forEach(b => (b.onclick = () => quizSession(b.dataset.quiz)));
  const qb = document.getElementById("qabtn"); if (qb) qb.onclick = qaSession;
  const qf = document.getElementById("qfbtn"); if (qf) qf.onclick = qfSession;
  const cb = document.getElementById("cfbtn"); if (cb) cb.onclick = cfPage;
  wireSubject();
  const nb = document.getElementById("nmbtn"); if (nb) nb.onclick = nmPage;
  const yb = document.getElementById("ytbtn"); if (yb) yb.onclick = () => ytPage();
  const ib = document.getElementById("introbtn"); if (ib) ib.onclick = introSession;
  const fb = document.getElementById("flashbtn"); if (fb) fb.onclick = () => flashSession();
  deck();
  const go = document.getElementById("go"); if (go) go.onclick = action;
  const ahead = document.getElementById("ahead"); if (ahead) ahead.onclick = legs[0].go;
  $app.querySelectorAll("[data-lesson]").forEach(b => (b.onclick = () => learnSession([+b.dataset.lesson])));
  $app.querySelectorAll("[data-wflash]").forEach(b => (b.onclick = () => flashSession(weekAll(+b.dataset.wflash), { week: +b.dataset.wflash })));
  $app.querySelectorAll("[data-wtest]").forEach(b => (b.onclick = () => weekTest(+b.dataset.wtest)));
  const bk = document.getElementById("book"); if (bk) bk.onclick = bookPage;
  document.getElementById("move").onclick = transferDialog;
  syncLabel();
  $app.querySelectorAll("[data-leg]").forEach(b => (b.onclick = () => { const l = legs[b.dataset.leg - 1]; if (!(l.done && l.no === 1)) l.go(); }));
  $app.querySelectorAll("[data-skip]").forEach(b => (b.onclick = () => { const n = +b.dataset.skip; setSkip(n, !skipSet().has(n)); home(); }));
  window.scrollTo(0, 0);
  onKey = e => { if (e.key === "Enter" && action) action(); };
}

// ---------- building sessions ----------
function learnSession(days) {
  const fresh = days.flatMap(n => lesson(n).items.map((_, i) => `${n}-${i}`));
  run(fresh.map(id => ({ t: "learn", id })), { kind: "learn", days, fresh });
}
const speakSession = () => run(dueIds("s").slice(0, REVIEW_CAP).map(id => ({ t: "speak", id })), { kind: "speak" });
const writeSession = () => run(dueIds("w").slice(0, REVIEW_CAP).map(id => ({ t: "write", id })), { kind: "write" });
function checkSession() {
  const ids = shuffle(Object.keys(S.cards).filter(id => ITEMS[id])).slice(0, 20);
  const half = Math.ceil(ids.length / 2);
  run([...ids.slice(0, half).map(id => ({ t: "speak", id, check: true })), ...ids.slice(half).map(id => ({ t: "write", id, check: true }))], { kind: "check" });
}

// the cards missed most / least settled: say them, then type them, graded like any review
const weakIds = (n = 10) => Object.entries(S.cards).filter(([id]) => ITEMS[id])
  .sort((a, b) => (a[1].s.box + a[1].w.box) - (b[1].s.box + b[1].w.box) || (b[1].s.miss + b[1].w.miss) - (a[1].s.miss + a[1].w.miss))
  .slice(0, n).map(([id]) => id);
// the flashcard on the home page: the missed cards, one at a time; tap to flip, arrows to move. Nothing is graded here
let deckPos = 0, deckMode = null;
// today's deck: the cards of the last lessons learned, then the cards due for review today (up to 20)
const dailyIds = () => {
  const days = [...new Set([...S.learned.slice(-PER_DAY), ...(S.log[today()]?.lessons || [])])];
  const all = Object.keys(S.cards).filter(id => ITEMS[id]);
  const recent = all.filter(id => days.includes(ITEMS[id].day)).sort((a, b) => days.indexOf(ITEMS[b].day) - days.indexOf(ITEMS[a].day));
  const due = all.filter(id => !recent.includes(id) && (S.cards[id].s.due <= today() || S.cards[id].w.due <= today()));
  return [...recent, ...due].slice(0, 20);
};
function deck(open = false) {
  const el = document.getElementById("deck"); if (!el) return;
  const day = dailyIds(), miss = missedIds();
  if (!deckMode) deckMode = day.length ? "day" : "miss";
  const ids = deckMode === "day" ? day : miss;
  const tabs = `<div class="seg deck-seg" role="tablist">
      <button role="tab" data-mode="day" aria-selected="${deckMode === "day"}">การ์ดวันนี้ <span class="cnt">${day.length}</span></button>
      <button role="tab" data-mode="miss" aria-selected="${deckMode === "miss"}">ที่พลาด <span class="cnt">${miss.length}</span></button>
    </div>`;
  const wireTabs = () => el.querySelectorAll("[data-mode]").forEach(b => (b.onclick = () => { deckMode = b.dataset.mode; deckPos = 0; deck(); }));
  if (!ids.length) {
    el.innerHTML = `${tabs}<div class="deck-card empty"><p>${deckMode === "day" ? "ยังไม่มีการ์ดวันนี้" : "ยังไม่มีใบที่พลาด"}</p><small>${deckMode === "day" ? "เรียนบทใหม่แล้วการ์ดจะมาอยู่ตรงนี้" : "ตอบผิดเมื่อไหร่ ใบนั้นจะมาอยู่ตรงนี้ให้พลิกทวน"}</small></div>`;
    return wireTabs();
  }
  deckPos = (deckPos + ids.length) % ids.length;
  const it = ITEMS[ids[deckPos]], c = S.cards[ids[deckPos]], misses = c.s.miss + c.w.miss;
  const ctx = it.th.match(/^\(([^)]+)\)\s*(.+)$/);
  el.innerHTML = `${tabs}
    <div class="deck-card${open ? " open" : ""}" id="deck-card" role="button" tabindex="0" aria-label="${open ? "ซ่อนคำตอบ" : "พลิกดูคำตอบ"}">
      <span class="deck-tag">${deckMode === "day" ? `บท ${it.day} ใบที่ ${deckPos + 1}/${ids.length}` : `ใบที่พลาด ${deckPos + 1}/${ids.length} ผิด ${misses} ครั้ง`}</span>
      ${ctx ? `<span class="deck-ctx">${esc(ctx[1])}</span>` : ""}<p class="deck-th">${esc(ctx ? ctx[2] : it.th)}</p>
      ${open ? `<div class="deck-back"><b lang="en">${esc(it.chunk)}${it.short ? ` (${esc(it.short)})` : ""}</b><span class="deck-mean">${esc(it.mean || "")}</span><p lang="en">${modelHtml(it, null)}</p></div>`
        : `<span class="deck-hint">นึกในใจก่อน แล้วแตะเพื่อพลิก</span>`}
    </div>
    <div class="deck-nav">
      <button class="btn-icon" id="deck-prev" aria-label="ใบก่อนหน้า">${ICON.back}</button>
      <button class="btn-icon" id="deck-say" aria-label="ฟัง">${ICON.play}<span>ฟัง</span></button>
      <button class="btn-icon" id="deck-next" aria-label="ใบถัดไป">${ICON.fwd}</button>
    </div>
    <button class="btn-line deck-all" id="deck-all">เปิด${deckMode === "day" ? "การ์ดวันนี้" : "ใบที่พลาด"}ทั้งชุด ${Math.min(20, ids.length)} ใบ ให้คะแนนตัวเอง</button>`;
  wireTabs();
  document.getElementById("deck-all").onclick = () => flashSession(ids.slice(0, 20));
  const card = document.getElementById("deck-card");
  const flip = () => { deck(!open); if (!open) say(it.en); };
  card.onclick = flip;
  card.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } };
  document.getElementById("deck-prev").onclick = () => { deckPos--; deck(); };
  document.getElementById("deck-next").onclick = () => { deckPos++; deck(); };
  document.getElementById("deck-say").onclick = () => say(it.en);
}
// flashcards: every card missed before, most missed first (up to 20)
const missedIds = () => Object.entries(S.cards).filter(([id, c]) => ITEMS[id] && c.s.miss + c.w.miss > 0)
  .sort((a, b) => (b[1].s.miss + b[1].w.miss) - (a[1].s.miss + a[1].w.miss) || (a[1].s.box + a[1].w.box) - (b[1].s.box + b[1].w.box)).map(([id]) => id);
const flashSession = (ids = missedIds().slice(0, 20), extra = {}) => run(ids.map(id => ({ t: "flash", id })), { kind: "flash", ...extra });
// a week box on the home page: its learned cards, and a test once every lesson in it is learned
const WEEKS = [[1, 7, "สัปดาห์ 1"], [8, 14, "สัปดาห์ 2"], [15, 21, "สัปดาห์ 3"], [22, 29, "สัปดาห์ 4"], [30, 38, "Idiom สแลง"], [39, 99, "งาน Test Dev"]];
const weekOf = a => WEEKS.find(w => w[0] === a);
const weekIds = a => { const [, b] = weekOf(a); return Object.keys(S.cards).filter(id => ITEMS[id] && ITEMS[id].day >= a && ITEMS[id].day <= b); };
// flashcards of a week: every chunk in it, the learned ones first (a preview of the rest does no harm)
const weekAll = a => { const [, b] = weekOf(a), all = LESSONS.filter(d => d.day >= a && d.day <= b).flatMap(d => d.items.map((_, i) => `${d.day}-${i}`)); return [...shuffle(all.filter(id => S.cards[id])), ...all.filter(id => !S.cards[id])]; };
// 8 spoken + 8 typed from that week, then 4 chains that use its chunks. No hints, no retries; a wrong card counts as missed
function weekTest(a) {
  const ids = shuffle(weekIds(a)).slice(0, 16), half = Math.ceil(ids.length / 2);
  const [, b] = weekOf(a);
  const inWeek = u => { const d = ITEMS[CHUNK_ID[u.toLowerCase()]].day; return d >= a && d <= b; };
  const ch = shuffle(openChains().filter(c => c.use.some(inWeek))).sort((x, y) => y.use.filter(inWeek).length - x.use.filter(inWeek).length).slice(0, 4);
  run([...ids.slice(0, half).map(id => ({ t: "speak", id, check: "week" })), ...ids.slice(half).map(id => ({ t: "write", id, check: "week" })),
    ...shuffle(ch).map(c => ({ t: "chain", id: c.id, check: "week" }))], { kind: "wtest", week: a });
}
// test: the last lessons learned, or 20 random cards from everything learned
function quizSession(scope) {
  const days = scope === "recent" ? S.learned.slice(-PER_DAY) : null;
  const ids = Object.keys(S.cards).filter(id => ITEMS[id] && (!days || days.includes(ITEMS[id].day)));
  run(shuffle(ids).slice(0, 20).map(id => ({ t: "quiz", id })), { kind: "quiz", scope });
}
function weakSession() {
  const ids = shuffle(weakIds());
  run([...ids.map(id => ({ t: "speak", id })), ...ids.map(id => ({ t: "write", id }))], { kind: "drill" });
}
function syncLabel() {
  const el = document.getElementById("sync"); if (!el) return;
  el.textContent = !API ? "บันทึกในเครื่องนี้" : sync === "ok" ? (location.hostname === "localhost" || location.hostname === "127.0.0.1" ? "บันทึกไว้ที่เครื่องนี้แล้ว" : "บันทึกที่เซิร์ฟเวอร์ ใช้ต่อได้ทุกเครื่อง") : sync === "off" ? "บันทึกเฉพาะเครื่องนี้" : "";
  el.className = `sync ${sync}`;
}
// ---------- moving progress between devices: a file out, a file in, merged card by card ----------
function mergeProgress(a, b) {
  a = migrate(a); b = migrate(b);
  const m = migrate({ ...a });
  m.learned = [...new Set([...a.learned, ...b.learned])].sort((x, y) => x - y);
  m.studyDays = Math.max(a.studyDays || 0, b.studyDays || 0);
  m.lastNewDate = [a.lastNewDate || "", b.lastNewDate || ""].sort().at(-1);
  for (const [id, c] of Object.entries(b.cards)) {
    const mine = m.cards[id];
    if (!mine) { m.cards[id] = c; continue; }
    // per track, keep the copy that has seen more practice
    for (const tr of ["s", "w"]) if ((c[tr].n || 0) > (mine[tr].n || 0)) mine[tr] = c[tr];
  }
  for (const [id, c] of Object.entries(b.td)) if ((c.n || 0) > (m.td[id]?.n || 0)) m.td[id] = c;
  for (const [id, c] of Object.entries(b.yt)) if (!m.yt[id] || (c.n || 0) > (m.yt[id].n || 0)) m.yt[id] = c;
  for (const [id, t] of Object.entries(b.intro)) if (!m.intro[id]) m.intro[id] = t;
  for (const [id, d] of Object.entries(b.badges)) if (!m.badges[id] || d < m.badges[id]) m.badges[id] = d;
  for (const [id, c] of Object.entries(b.qa)) if ((c.n || 0) > (m.qa[id]?.n || 0)) m.qa[id] = c;
  for (const [id, c] of Object.entries(b.chains)) if ((c.n || 0) > (m.chains[id]?.n || 0)) m.chains[id] = c;
  for (const [w, r] of Object.entries(b.weeks)) if (!m.weeks[w] || r.best > m.weeks[w].best) m.weeks[w] = { ...r, n: Math.max(r.n || 1, m.weeks[w]?.n || 1) };
  for (const [d, t] of Object.entries(b.time)) m.time[d] = Math.max(m.time[d] || 0, t);
  for (const [d, l] of Object.entries(b.log)) m.log[d] = { ...(m.log[d] || {}), ...l };
  const seen = new Set(m.checks.map(c => c.date + c.speak + c.write));
  for (const c of b.checks) if (!seen.has(c.date + c.speak + c.write)) m.checks.push(c);
  m.checks.sort((x, y) => x.date.localeCompare(y.date));
  return m;
}
function transferDialog() {
  const dlg = document.createElement("dialog");
  dlg.className = "transfer";
  dlg.innerHTML = `
    <h2>ย้ายความคืบหน้า</h2>
    <p>ใช้ตอนเรียนสลับคอมกับมือถือ ส่งออกเป็นไฟล์จากเครื่องหนึ่ง แล้วนำเข้าที่อีกเครื่อง ส่งไฟล์ผ่าน AirDrop หรือ LINE หาตัวเองก็ได้</p>
    <div class="t-row">
      <div><b>1. เครื่องที่มีความคืบหน้า</b><small>ได้ไฟล์ boarding-progress.json</small></div>
      <button class="btn-line" id="exp">ส่งออกไฟล์</button>
    </div>
    <div class="t-row">
      <div><b>2. อีกเครื่อง</b><small>รวมกับของเดิมในเครื่องนี้ ไม่ลบอะไรทิ้ง</small></div>
      <label class="btn-primary file-btn">นำเข้าไฟล์<input type="file" id="imp" accept=".json,application/json"></label>
    </div>
    <p class="t-msg" id="tmsg" role="status"></p>
    <form method="dialog"><button class="btn-line">ปิด</button></form>`;
  document.body.appendChild(dlg);
  dlg.addEventListener("close", () => { dlg.remove(); if (screen === "home") home(); });
  dlg.querySelector("#exp").onclick = () => {
    const blob = new Blob([JSON.stringify(S)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = `boarding-progress-${today()}.json`;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    dlg.querySelector("#tmsg").textContent = `ส่งออกแล้ว ${Object.keys(S.cards).length} ใบ ${S.learned.length} บท`;
  };
  dlg.querySelector("#imp").onchange = async e => {
    const f = e.target.files[0]; if (!f) return;
    const msg = dlg.querySelector("#tmsg");
    try {
      const data = JSON.parse(await f.text());
      if (!data || typeof data.cards !== "object") throw 0;
      const before = Object.keys(S.cards).length;
      S = mergeProgress(S, data); save();
      msg.textContent = `นำเข้าแล้ว ตอนนี้มี ${Object.keys(S.cards).length} ใบ (เพิ่ม ${Object.keys(S.cards).length - before}) ${S.learned.length} บท`;
    } catch { msg.textContent = "ไฟล์นี้ไม่ใช่ไฟล์ความคืบหน้าของ Boarding"; }
  };
  dlg.showModal();
}

const level = t => t.box >= 3 ? ["แน่น", "ok"] : t.n ? ["กำลังจำ", "mid"] : ["ใหม่", "new"];

// ---------- the chunk book: everything learned, searchable, with the weak ones first on demand ----------
function bookPage(filter = "all", q = "") {
  stopMic(); screen = "book";
  const all = Object.keys(S.cards).filter(id => ITEMS[id]);
  const weak = new Set(all.filter(id => S.cards[id].s.miss + S.cards[id].w.miss > 0));
  const show = () => {
    const ql = q.trim().toLowerCase();
    const ids = all.filter(id => filter === "all" || weak.has(id)).filter(id => {
      if (!ql) return true; const it = ITEMS[id];
      return [it.chunk, it.short, it.mean, it.en, it.th, lesson(it.day).title].some(x => x && x.toLowerCase().includes(ql));
    }).sort((a, b) => filter === "weak"
      ? (S.cards[b].s.miss + S.cards[b].w.miss) - (S.cards[a].s.miss + S.cards[a].w.miss)
      : ITEMS[a].day - ITEMS[b].day || +a.split("-")[1] - +b.split("-")[1]);
    document.getElementById("rows").innerHTML = ids.length ? ids.map(id => {
      const it = ITEMS[id], c = S.cards[id], sp = level(c.s), wr = level(c.w);
      return `<tr class="${weak.has(id) && filter === "all" ? "weakrow" : ""}">
        <td class="c"><span lang="en">${esc(it.chunk)}${it.short ? ` <small class="short">(${esc(it.short)})</small>` : ""}</span><small class="m-mean">${esc(it.mean || "")}</small></td>
        <td>${esc(it.mean || "")}</td>
        <td><span lang="en">${esc(it.en)}</span><small>${esc(it.th)}</small></td>
        <td class="lv"><span class="lvl lvl-${sp[1]}">พูด ${sp[0]}</span><span class="lvl lvl-${wr[1]}">เขียน ${wr[0]}</span></td>
        <td><button class="btn-icon small" data-say="${esc(it.en)}" aria-label="ฟัง ${esc(it.chunk)}">${ICON.play}</button></td>
      </tr>`;
    }).join("") : `<tr><td colspan="5" class="empty">${q ? "ไม่เจอคำนี้ในสมุด" : "ยังไม่มีใบที่พลาด"}</td></tr>`;
    document.getElementById("count").textContent = `${ids.length} ใบ`;
    $app.querySelectorAll("[data-say]").forEach(b => (b.onclick = () => say(b.dataset.say)));
  };
  $app.innerHTML = `${topbar(`<a href="#" id="quit">${ICON.back}<span>หน้าแรก</span></a>`)}
    <main class="wrap summary book-page">
      <div class="summary-head">
        <div><h1>สมุด chunk</h1><p class="route-note">ทุกใบที่เรียนแล้ว ${all.length} ใบ ค้นได้ทั้งอังกฤษและไทย เปิดดูก่อนเข้าประชุมได้</p></div>
        ${weak.size ? `<div class="go-row"><button class="btn-line" id="flash">แฟลชการ์ด</button><button class="btn-primary" id="drill">ฝึกใบที่พลาดบ่อย 10 ใบ</button></div>` : ""}
      </div>
      <div class="book-tools">
        <label class="search"><span class="sr">ค้นหา</span><input id="q" type="search" placeholder="ค้นหา เช่น deadline หรือ ประชุม" value="${esc(q)}" autocomplete="off"></label>
        <div class="seg" role="tablist">
          <button role="tab" data-f="all" aria-selected="${filter === "all"}">ทั้งหมด</button>
          <button role="tab" data-f="weak" aria-selected="${filter === "weak"}">พลาดบ่อย <span class="cnt">${weak.size}</span></button>
        </div>
        <span class="count" id="count"></span>
      </div>
      <table class="stubs">
        <thead><tr><th>chunk</th><th>ความหมาย</th><th>ประโยค</th><th>ระดับ</th><th></th></tr></thead>
        <tbody id="rows"></tbody>
      </table>
    </main>`;
  document.getElementById("quit").onclick = e => { e.preventDefault(); home(); };
  const dr = document.getElementById("drill"); if (dr) dr.onclick = weakSession;
  const fl = document.getElementById("flash"); if (fl) fl.onclick = () => flashSession();
  const qi = document.getElementById("q");
  qi.oninput = () => { q = qi.value; show(); };
  $app.querySelectorAll("[data-f]").forEach(b => (b.onclick = () => bookPage(b.dataset.f, q)));
  show();
  window.scrollTo(0, 0);
  onKey = e => { if (e.key === "Escape") home(); };
}

// ---------- running a session ----------
// a flash card turns over: it spins to edge-on, the content swaps, and it spins back
let flipping = false;
const flipFx = fn => {
  const el = document.querySelector(".coupon-main");
  if (flipping) return;
  if (!el || !el.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) return fn();
  flipping = true;
  // never let a lost animation-finish event lock the card
  const unlock = setTimeout(() => (flipping = false), 600);
  const view = a => ({ transform: `perspective(900px) rotateY(${a}deg)` });
  el.animate([view(0), view(90)], { duration: 130, easing: "ease-in" }).onfinish = () => {
    fn();
    el.animate([view(-90), view(0)], { duration: 220, easing: "cubic-bezier(.16, 1, .3, 1)" }).onfinish = () => { clearTimeout(unlock); flipping = false; };
  };
};
// tapping the card itself also turns it, not only the button
const tapFlip = flip => {
  const m = document.querySelector(".coupon-main");
  if (!m) return;
  m.classList.add("tappable");
  m.addEventListener("click", e => { if (!e.target.closest("button, a, input, textarea, .sw")) flip(); });
};
// a card has two sides: the question and the answer; every tap turns it over again
const setSide = back => {
  document.querySelectorAll(".coupon-main .prompt, .coupon-main .context").forEach(e => (e.hidden = back));
  const b = document.getElementById("back"); if (b) b.hidden = !back;
};
const addFlipBtn = flip => {
  const nav = document.getElementById("nav");
  if (!nav || document.getElementById("flipb")) return;
  const b = document.createElement("button"); b.className = "btn-line flip-b"; b.id = "flipb"; b.textContent = "พลิกกลับ";
  b.onclick = flip; nav.firstElementChild.after(b);
};
// drag the card right = I know it, left = not yet (like a stack of cards); arrow keys and buttons still work
const swipeRate = rate => {
  const m = document.querySelector(".coupon-main");
  if (!m) return;
  const tag = (c, t) => { const e = document.createElement("span"); e.className = "sw-tag " + c; e.textContent = t; m.appendChild(e); return e; };
  const yes = tag("sw-ok", "จำได้"), no = tag("sw-no", "ยังไม่ได้");
  const hint = document.createElement("p"); hint.className = "swipe-hint"; hint.textContent = "ปัดการ์ดไปขวาถ้าจำได้ ปัดไปซ้ายถ้ายังไม่ได้";
  m.closest(".stage").appendChild(hint);
  m.style.touchAction = "pan-y";
  m.closest(".coupon").classList.add("fixed-card"); // every card and both sides are the same size
  let x0 = 0, y0 = 0, dx = 0, drag = false, down = false, t0 = 0, sent = false;
  const pose = () => {
    m.style.transform = `translateX(${dx}px) rotate(${dx / 28}deg)`;
    const a = Math.min(1, Math.abs(dx) / 110);
    yes.style.opacity = dx > 0 ? a : 0; no.style.opacity = dx < 0 ? a : 0;
  };
  m.addEventListener("pointerdown", e => {
    if (sent || flipping || e.button > 0 || e.target.closest("button, a, input, textarea, .sw")) return;
    down = true; drag = false; x0 = e.clientX; y0 = e.clientY; dx = 0; t0 = Date.now();
  });
  m.addEventListener("pointermove", e => {
    if (!down || sent) return;
    const mx = e.clientX - x0, my = e.clientY - y0;
    if (!drag) {
      if (Math.abs(my) > 12 && Math.abs(my) > Math.abs(mx)) { down = false; return; } // scrolling, not swiping
      if (Math.abs(mx) < 8) return;
      drag = true; m.setPointerCapture(e.pointerId); m.style.transition = "none";
    }
    dx = mx; pose();
  });
  const end = () => {
    if (!down) return; down = false;
    if (!drag) return;
    const fast = Math.abs(dx) / Math.max(1, Date.now() - t0) > 0.6;
    if (Math.abs(dx) > 100 || (fast && Math.abs(dx) > 40)) {
      sent = true; const ok = dx > 0, away = (ok ? 1 : -1) * Math.max(innerWidth, 600);
      const go = () => rate(ok);
      if (!m.animate || matchMedia("(prefers-reduced-motion: reduce)").matches) return go();
      m.animate([{ transform: m.style.transform }, { transform: `translateX(${away}px) rotate(${away / 28}deg)`, opacity: 0.4 }], { duration: 190, easing: "ease-in", fill: "forwards" }).onfinish = go;
    } else {
      dx = 0; m.style.transition = "transform .25s cubic-bezier(.16,1,.3,1)"; pose();
    }
  };
  m.addEventListener("pointerup", end); m.addEventListener("pointercancel", end);
  // a drag must not count as a tap that flips the card
  m.addEventListener("click", e => { if (drag) { e.stopPropagation(); e.preventDefault(); drag = false; } }, true);
};
function run(steps, info) {
  if (!steps.length) return home();
  screen = "run"; lastAct = Date.now(); runSec = 0; setTitle(TITLES[info.kind]);
  const results = {}; // id -> right on the first try
  const marks = {};   // id -> stamp kind of the first try
  let pos = 0, tick = null, planeAt = 0;

  // the coupon book: one segment per card, filled once answered
  const book = () => {
    const cards = steps.filter(s => !s.retry);
    const doneN = Object.keys(marks).length;
    const k = s => `${s.t}:${s.id}`; // one chunk can be both said and typed in a session
    const segs = cards.map(s => `<i class="${marks[k(s)] ? "s-" + marks[k(s)] : ""}${s === steps[pos] ? " cur" : ""}"></i>`).join("");
    // the plane sits on the bar and flies on to the next segment; the streak counts right answers in a row
    const to = Math.min(doneN, cards.length) / cards.length * 100, from = Math.min(planeAt, to);
    planeAt = to;
    let streak = 0; for (let i = pos - 1; i >= 0; i--) { const m = marks[k(steps[i])]; if (m === "ok") streak++; else if (m) break; }
    const cardsFlash = ["flash", "tf", "yf", "qf"].includes(steps[0].t) || (steps[0].t === "nm" && NM[steps[0].id]?.mode === "read");
    const nOk = Object.values(marks).filter(v => v === "ok").length, nNo = Object.values(marks).filter(v => v === "no").length;
    return `${topbar(`<a href="#" id="quit">${ICON.back}<span>ออก</span></a>`)}
      <div class="book wrap"><div class="segs" role="progressbar" aria-label="ความคืบหน้า" aria-valuemin="0" aria-valuemax="${cards.length}" aria-valuenow="${Math.min(doneN, cards.length)}">${segs}<span class="bar-plane" style="--from:${from}%;--to:${to}%">${ICON.plane}</span></div>${streak >= 3 ? `<span class="streak" title="ถูกติดกัน">${ICON.plane}<b class="carbon">${streak}</b> ติดกัน</span>` : ""}${cardsFlash ? `<span class="kn kn-no" title="ยังไม่ได้">${nNo}</span><span class="kn kn-ok" title="จำได้">${nOk}</span>` : ""}<span class="book-count"><b class="carbon">${Math.min(doneN, cards.length)}</b> / ${cards.length}</span></div>`;
  };
  const wireQuit = () => { document.getElementById("quit").onclick = e => { e.preventDefault(); stop(); act(); lastAct = null; save(); home(); }; };
  const stop = () => { clearTimeout(sayTimer); speechSynthesis.cancel(); stopMic(); clearInterval(tick); };
  const next = () => { stop(); pos++; show(); };

  const finish = () => {
    act(); lastAct = null;
    if (info.kind === "learn") {
      const fresh = info.days.filter(d => !S.learned.includes(d)), lg = logToday();
      lg.lessons = [...new Set([...(lg.lessons || []), ...fresh])];
      S.learned = [...new Set([...S.learned, ...info.days])];
      if (S.lastNewDate !== today()) S.studyDays++;
      S.lastNewDate = today();
      S.lastLessons = info.days.length > 1 ? `${info.days[0]}–${info.days.at(-1)}` : `${info.days[0]}`;
      logToday().learn = true; checkBadges(); save();
      return home();
    }
    if (info.kind === "check") {
      const of = t => steps.filter(s => s.t === t && !s.retry);
      const sp = of("speak"), wr = of("write");
      S.checks.push({ date: today(), speak: pct(sp.filter(s => marks[`speak:${s.id}`] === "ok").length, sp.length), write: pct(wr.filter(s => results[`write:${s.id}`]).length, wr.length) });
    } else if (info.kind === "wtest") {
      const n = Object.keys(results).length, p = pct(Object.values(results).filter(Boolean).length, n), w = S.weeks[info.week];
      S.weeks[info.week] = { last: p, best: Math.max(p, w?.best || 0), date: today(), n: (w?.n || 0) + 1 };
    } else if (info.kind !== "flash" || !info.week) logToday()[info.kind] = true;
    checkBadges(); save();
    done(info, results, marks, steps);
  };

  const show = () => {
    if (pos >= steps.length) return finish();
    act();
    const step = steps[pos];
    if (step.t === "learn") learnCard(step); else if (step.t === "speak") speakCard(step); else if (step.t === "flash") flashCard(step); else if (step.t === "quiz") quizCard(step); else if (step.t === "chain") chainCard(step); else if (step.t === "qa") qaCard(step); else if (step.t === "qf") qfCard(step); else if (step.t === "yf") yfCard(step); else if (step.t === "nm") nmCard(step); else if (step.t === "tf") tfCard(step); else writeCard(step);
  };

  const audioButtons = (micLabel = "พูดตาม") => `
    <button class="btn-icon" id="again">${ICON.play}<span>ฟัง</span></button>
    <button class="btn-icon" id="slowbtn">${ICON.slow}<span>ช้า</span></button>
    <button class="btn-icon" id="mic">${ICON.mic}<span>${micLabel}</span></button>`;
  const micBusy = (on, idle = "พูดตาม") => { const b = document.getElementById("mic"); if (b) { b.classList.toggle("on", on); b.querySelector("span").textContent = on ? "กำลังฟัง" : idle; } };
  const serial = item => `L${pad(item.day)}·${pad(+item.id.split("-")[1] + 1)}`;

  // --- review: flashcards of the cards missed before. Thai first, think, flip, rate yourself. No effect on the review dates ---
  const reviewShell = (step, item, tab, body, keys) => {
    const cards = steps.filter(s => !s.retry);
    const n = cards.indexOf(step) + 1;
    $app.innerHTML = `${book()}
      <main class="wrap stage learn">
        <article class="coupon card">
          <div class="coupon-main">
            <div class="tabs"><div><span>ทบทวน</span><b>${tab}</b></div><div><span>บทที่</span><b>${item.day}</b></div><div><span>ข้อ</span><b>${step.retry ? "อีกรอบ" : `${n} / ${cards.length}`}</b></div></div>
            ${promptHtml(item.th)}
            ${body}
          </div>
          <div class="coupon-stub listen-stub">
            <span class="serial">${serial(item)}</span>
            <button class="play-big" id="again" aria-label="ฟัง" hidden>${ICON.play}</button>
            <span class="stub-label" id="stub-label">${tab === "แฟลชการ์ด" ? "นึกในใจก่อน แล้วเปิดดู" : "เลือกประโยคที่ตรงกับภาษาไทย"}</span>
          </div>
        </article>
      </main>
      <div id="keys">${keysRow(keys)}</div>`;
    wireQuit();
    const again = document.getElementById("again");
    again.onclick = () => say(item.en);
    return again;
  };
  const answerHtml = item => `
    <div class="flip">
      <p class="chunk-line" lang="en"><b>${esc(item.chunk)}</b>${item.short ? ` <span class="short">(${esc(item.short)})</span>` : ""} <span class="mean">${esc(item.mean || "")}</span></p>
      <p class="example" lang="en">${modelHtml(item, null)}</p>
      ${item.note ? `<p class="note">${esc(item.note)}</p>` : ""}
    </div>`;
  const flashCard = step => {
    const item = ITEMS[step.id];
    const again = reviewShell(step, item, "แฟลชการ์ด", `<div id="back"></div><nav class="learn-nav" id="nav"><button class="btn-primary" id="flip">พลิกดูคำตอบ</button></nav>`, [["Space", "พลิก"]]);
    let open = false;
    const rate = ok => {
      const key = `flash:${item.id}`;
      if (!(key in results)) { results[key] = ok; marks[key] = ok ? "ok" : "no"; }
      if (!ok && !step.retry) steps.push({ t: "flash", id: item.id, retry: true });
      next();
    };
    let shown = false;
    const flip = () => flipFx(() => flip0());
    const flip0 = () => {
      // Tab again turns the card back to the Thai side
      if (open) { shown = !shown; setSide(shown); if (shown) say(item.en); return; }
      open = shown = true;
      document.getElementById("back").innerHTML = answerHtml(item);
      document.getElementById("nav").innerHTML = `<button class="btn-line" id="no">${ICON.back}ยังจำไม่ได้</button><button class="btn-primary" id="yes">จำได้${ICON.fwd}</button>`;
      document.getElementById("keys").innerHTML = keysRow([["←", "ยังจำไม่ได้"], ["→", "จำได้"], ["Space", "พลิก"], ["R", "ฟัง"], ["S", "ฟังช้า"]]);
      document.getElementById("stub-label").textContent = "ฟังแล้วพูดตาม";
      again.hidden = false;
      document.getElementById("no").onclick = () => rate(false);
      document.getElementById("yes").onclick = () => rate(true); addFlipBtn(flip); setSide(true);
      say(item.en);
    };
    document.getElementById("flip").onclick = flip; tapFlip(flip); swipeRate(rate);
    onKey = e => {
      const k = e.key.toLowerCase();
      if (e.key === "Tab" || e.key === " " || (!open && e.key === "Enter")) { e.preventDefault(); flip(); }
      else if (open && (e.key === "1" || e.key === "ArrowLeft")) { e.preventDefault(); rate(false); }
      else if (open && (e.key === "2" || e.key === "ArrowRight" || e.key === "Enter")) { e.preventDefault(); rate(true); }
      else if (open && k === "r") say(item.en);
      else if (open && k === "s") say(item.en, true);
    };
  };

  // --- test: Thai prompt, pick the right English out of 4. A wrong pick sends the card back to box 0 for writing ---
  const quizCard = step => {
    const item = ITEMS[step.id];
    const same = lesson(item.day).items.filter(x => x.en !== item.en);
    const pool = Object.keys(S.cards).map(id => ITEMS[id]).filter(x => x && x.en !== item.en);
    const wrong = [...shuffle([...same]).slice(0, 2), ...shuffle([...pool])];
    const opts = shuffle([item, ...[...new Map(wrong.map(x => [x.en, x])).values()].filter(x => x.en !== item.en).slice(0, 3)]);
    const again = reviewShell(step, item, "แบบทดสอบ",
      `<ol class="choices">${opts.map((o, i) => `<li><button class="choice" data-i="${i}" lang="en"><kbd>${i + 1}</kbd><span>${esc(o.en)}</span></button></li>`).join("")}</ol>
       <div id="back"></div><nav class="learn-nav" id="nav"></nav>`,
      [["1", ""], ["2", ""], ["3", ""], ["4", "เลือก"]]);
    let picked = false;
    const pick = i => {
      if (picked || !opts[i]) return; picked = true;
      const ok = opts[i] === item, key = `quiz:${item.id}`;
      if (!(key in results)) { results[key] = ok; marks[key] = ok ? "ok" : "no"; }
      announce(ok ? "ok" : "no");
      if (!ok && S.cards[item.id]) grade(item.id, "w", "miss");
      document.querySelectorAll(".choice").forEach((b, k) => { b.disabled = true; b.classList.toggle("right", opts[k] === item); b.classList.toggle("wrong", k === i && !ok); });
      document.getElementById("back").innerHTML = answerHtml(item);
      document.getElementById("nav").innerHTML = `<span class="verdict ${ok ? "ok" : "no"}">${ok ? "ถูก" : "ยังไม่ใช่ ใบนี้จะกลับมาให้พิมพ์พรุ่งนี้"}</span><button class="btn-primary" id="fwd"><span>ต่อไป</span>${ICON.fwd}</button>`;
      document.getElementById("keys").innerHTML = keysRow([["Enter", "ต่อไป"], ["R", "ฟัง"]]);
      document.getElementById("stub-label").textContent = "ฟังแล้วพูดตาม";
      again.hidden = false;
      document.getElementById("fwd").onclick = next;
      say(item.en);
    };
    document.querySelectorAll(".choice").forEach(b => (b.onclick = () => pick(+b.dataset.i)));
    onKey = e => {
      if (!picked && /^[1-4]$/.test(e.key)) pick(+e.key - 1);
      else if (picked && e.key === "Enter") { e.preventDefault(); next(); }
      else if (picked && e.key.toLowerCase() === "r") say(item.en);
    };
  };

  // --- 1 learn: the chunk, its meaning and an example; listen and say it after the voice ---
  const learnCard = step => {
    const item = ITEMS[step.id];
    const n = info.fresh.indexOf(step.id) + 1;
    const ex = item.th.match(/^\(([^)]+)\)\s*(.+)$/);
    const first = pos === 0, last = pos === steps.length - 1;
    $app.innerHTML = `${book()}
      <main class="wrap stage learn">
        <article class="coupon card">
          <div class="coupon-main">
            <div class="tabs"><div><span>ขั้น 1</span><b>เรียน</b></div><div><span>บทที่</span><b>${item.day}</b></div><div><span>ลำดับ</span><b>${n} / ${info.fresh.length}</b></div></div>
            <h1 class="chunk" lang="en">${esc(item.chunk)}${item.short ? ` <span class="short">(${esc(item.short)})</span>` : ""}</h1>
            <p class="mean">${esc(item.mean || "")}</p>
            <div class="perf"></div>
            <p class="cap">ตัวอย่าง${ex ? ` (${esc(ex[1])})` : ""}</p>
            <p class="example" lang="en">${modelHtml(item, null)}</p>
            <p class="example-th">${esc(ex ? ex[2] : item.th)}</p>
            ${item.note ? `<p class="note">${esc(item.note)}</p>` : ""}
            <div id="heard"></div>
            <nav class="learn-nav">
              <button class="btn-line" id="prev" ${first ? "disabled" : ""}>${ICON.back}<span>ก่อนหน้า</span></button>
              <button class="btn-primary" id="fwd"><span>${last ? "ไปขั้นพูด" : "ต่อไป"}</span>${ICON.fwd}</button>
            </nav>
          </div>
          <div class="coupon-stub listen-stub">
            <span class="serial">${serial(item)}</span>
            <button class="play-big" id="again" aria-label="ฟัง">${ICON.play}</button>
            <span class="stub-label">ฟังแล้วพูดตาม</span>
            <div class="stub-tools">
              <button class="btn-icon" id="slowbtn">${ICON.slow}<span>ช้า</span></button>
              <button class="btn-icon" id="mic">${ICON.mic}<span>พูดตาม</span></button>
            </div>
          </div>
        </article>
      </main>
      ${keysRow([["←", "ก่อนหน้า"], ["→ / Enter", "ต่อไป"], ["R", "ฟัง"], ["S", "ฟังช้า"], ["M", "พูดตาม"]])}`;
    wireQuit();
    say(item.en);
    const repeat = () => {
      micBusy(true);
      listen((text, final) => { document.getElementById("heard").innerHTML = heardHtml(item, text, final); },
        err => { micBusy(false); if (err) document.getElementById("heard").innerHTML = `<p class="heard">${esc(err)}</p>`; });
    };
    const forward = () => { introduce(item.id); marks[`learn:${item.id}`] = "ok"; next(); };
    const back = () => { if (pos > 0 && steps[pos - 1].t === "learn") { stop(); pos--; show(); } };
    document.getElementById("again").onclick = () => say(item.en);
    document.getElementById("slowbtn").onclick = () => say(item.en, true);
    document.getElementById("mic").onclick = repeat;
    document.getElementById("fwd").onclick = forward;
    document.getElementById("prev").onclick = back;
    onKey = e => {
      const k = e.key.toLowerCase();
      if (e.key === "Enter" || e.key === "ArrowRight") { e.preventDefault(); forward(); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); back(); }
      else if (k === "r") say(item.en);
      else if (k === "s") say(item.en, true);
      else if (k === "m") repeat();
    };
  };

  // shared by speak and write: the coupon with the Thai prompt, clock and stamp, and the carbon copy under it
  const cardShell = (step, item, tab, body) => {
    const timed = !step.retry;
    $app.innerHTML = `${book()}
      <main class="wrap stage">
        <article class="coupon card" id="coupon">
          <div class="coupon-main">
            <div class="tabs"><div><span>${tab[0]}</span><b>${tab[1]}</b></div><div><span>บทที่</span><b>${item.day}</b></div>${timed ? `<div class="tab-clock"><span>เวลา</span><b class="clock" id="clock">${"<i></i>".repeat(10)}</b></div>` : ""}</div>
            ${promptHtml(item.th)}
            ${body}
          </div>
          <div class="coupon-stub" id="stub">
            <span class="serial">${serial(item)}</span>
            <span class="stub-label">${timed ? "วินาที" : "ใบนี้"}</span>
            <b class="carbon big" id="secs">${timed ? "0.0" : "อีกรอบ"}</b>
            <div id="stamp"></div>
          </div>
        </article>
        <section class="copy" id="res"></section>
      </main>
      <div id="keys"></div>`;
    wireQuit();
    const t0 = Date.now();
    if (timed) {
      const secs = document.getElementById("secs");
      const segs = [...document.querySelectorAll("#clock i")];
      tick = setInterval(() => {
        const t = Date.now() - t0;
        secs.textContent = (t / 1000).toFixed(1);
        segs.forEach((s, i) => s.classList.toggle("on", t >= (i + 1) * 1000));
        if (t > FAST_MS) secs.classList.add("over");
      }, 100);
    }
    return { t0, timed };
  };
  const copyHtml = (item, verdict, answer, slow, extra = "", tools = "") => {
    const ok = verdict !== "no";
    const label = verdict === "exact" ? (slow ? "ถูก แต่ยังช้า ต้องเร็วกว่านี้" : "ถูก")
      : verdict === "full" ? "ใช้ chunk ถูกแล้ว คนพูดกันแบบนี้"
      : verdict === "short" ? "ได้ chunk แล้ว ต่อให้เป็นประโยคเต็มแบบนี้"
      : answer ? "ยังไม่ใช่ chunk ที่ฝึก คนพูดกันว่า" : "เฉลย";
    return `
      <div class="copy-body ${ok ? "ok" : "no"}">
        <p class="verdict">${label}</p>
        <p class="model" lang="en">${modelHtml(item, ok || !answer ? null : answer)}</p>
        <p class="gloss"><span lang="en">${esc(item.chunk)}${item.short ? ` (${esc(item.short)})` : ""}</span> = ${esc(item.mean || "")}</p>
        ${item.note ? `<p class="note">${esc(item.note)}</p>` : ""}
        ${extra}
      </div>
      <div class="copy-tools">${tools}</div>`;
  };
  // first try decides the mark; grading per track; a miss comes back once at the end of the session
  const record = (step, item, tr, verdict, kind, hinted) => {
    const right = verdict !== "no";
    const key = `${step.t}:${item.id}`;
    if (!(key in results)) { results[key] = right; marks[key] = kind; }
    announce(kind);
    if (step.check === "week" && !right) { S.cards[item.id][tr].miss++; save(); }
    if (step.retry || step.check) return;
    grade(item.id, tr, !right ? "miss" : kind === "ok" ? "good" : "ok");
    if (!right) steps.push({ t: step.t, id: item.id, retry: true });
  };
  // "what I said / typed is right too": undo the miss
  const acceptMine = (step, item, tr) => {
    results[`${step.t}:${item.id}`] = true; marks[`${step.t}:${item.id}`] = "short";
    if (step.check === "week") { const t = S.cards[item.id][tr]; t.miss = Math.max(0, t.miss - 1); save(); }
    if (step.retry || step.check) return;
    const t = S.cards[item.id][tr];
    t.miss = Math.max(0, t.miss - 1); t.box = Math.max(t.box, 0); t.due = addDays(today(), 1); save();
    const again = steps.findIndex((s, i) => i > pos && s.retry && s.id === item.id && s.t === step.t);
    if (again > pos) steps.splice(again, 1);
  };

  // --- 2 speak: say the English for the Thai within 10 s; the mic transcribes, the same checker judges it ---
  const speakCard = step => {
    const item = ITEMS[step.id];
    const tab = step.check ? [step.check === "week" ? "สอบ" : "วัดผล", "พูด"] : ["ขั้น 2", step.retry ? "พูด อีกรอบ" : "พูด"];
    const { t0, timed } = cardShell(step, item, tab, `
      <div class="live" id="live"></div>
      <p class="hint" id="hint" lang="en"></p>`);
    const live = document.getElementById("live");
    const keys = document.getElementById("keys");
    let phase = "listen", spoken = "", verdict = null, ms = 0, hinted = false;
    const useMic = () => Rec && !micBroken;
    const slow = () => timed && ms > FAST_MS;
    const kind = () => verdict === "no" ? "no" : verdict === "short" || hinted ? "short" : slow() ? "late" : "ok";

    const setKeys = () => {
      keys.innerHTML = keysRow(
        phase === "listen" ? [["พูด", "ทั้งประโยค"], ["Enter", "ตรวจเลย"], ...(step.check ? [] : [["Tab", "ใบ้"]]), ["Esc", "ไม่รู้"]]
        : phase === "idle" ? [["M", "พูดใหม่"], ...(step.check ? [] : [["Tab", "ใบ้"]]), ["Esc", "ไม่รู้ ดูเฉลย"]]
        : phase === "self" ? [["พูด", "ออกมาดังๆ"], ["Enter", "ดูเฉลย"], ...(step.check ? [] : [["Tab", "ใบ้"]])]
        : phase === "rate" ? [["1", "พูดได้"], ["2", "เกือบ"], ["3", "พูดไม่ได้"]]
        : [["Enter", "ต่อ"], ["R", "ฟัง"], ["S", "ฟังช้า"], ["M", "พูดตาม"], ...(verdict === "no" && spoken ? [["Y", "ที่ฉันพูดก็ถูก"]] : [])]);
    };
    const showLive = (text, cls = "") => { live.className = `live ${cls}`; live.innerHTML = text; };

    const startListen = () => {
      phase = "listen"; setKeys();
      showLive(`${ICON.mic}<span>พูดเลย…</span>`, "on");
      listen(text => {
        if (phase !== "listen") return;
        spoken = text;
        if (phase === "listen") showLive(`${ICON.mic}<span lang="en">${esc(text) || "พูดเลย…"}</span>`, "on");
      }, err => {
        if (phase !== "listen") return;
        if (err || !useMic()) return selfMode(err);
        if (spoken.trim()) return judgeIt(spoken);
        phase = "idle"; showLive("ไม่ได้ยินเสียง กด M แล้วพูดใหม่", "quiet"); setKeys();
      });
    };
    const selfMode = msg => {
      phase = "self"; setKeys();
      showLive(`<span>${esc(msg || "พูดออกมาดังๆ ทั้งประโยค แล้วกด Enter ดูเฉลย")}</span>`, "quiet");
    };
    const stopClock = () => { ms = Date.now() - t0; clearInterval(tick); if (timed) document.getElementById("secs").textContent = (ms / 1000).toFixed(1); };
    const stampIt = () => {
      document.getElementById("stamp").innerHTML = stampHtml(kind());
      document.getElementById("coupon").classList.add("stamped", verdict === "no" ? "is-no" : "is-ok");
    };
    const tools = () => `${audioButtons()}${verdict === "no" && spoken ? `<button class="btn-line" id="mine">ที่ฉันพูดก็ถูก</button>` : ""}`;
    const said = () => spoken ? `<p class="heard">ไมค์ได้ยิน <span lang="en">${esc(spoken)}</span></p>` : "";
    const render = (extra = "") => {
      document.getElementById("res").innerHTML = copyHtml(item, verdict, spoken, slow(), said() + extra, tools());
      document.getElementById("again").onclick = () => say(item.en);
      document.getElementById("slowbtn").onclick = () => say(item.en, true);
      document.getElementById("mic").onclick = practice;
      const mine = document.getElementById("mine"); if (mine) mine.onclick = mineIt;
    };
    const judgeIt = text => {
      stopMic(); stopClock();
      verdict = text.trim() ? judge(item, text) : "no";
      phase = "shown";
      showLive(spoken ? `<span lang="en">${esc(spoken)}</span>` : "", "done");
      record(step, item, "s", verdict, kind(), hinted);
      stampIt(); render(); say(item.en); setKeys();
    };
    const reveal = () => { // no mic: show the answer, the learner rates what they said
      stopClock(); phase = "rate"; setKeys();
      showLive("เทียบกับที่พูดไป แล้วกด 1 2 หรือ 3", "quiet");
      document.getElementById("res").innerHTML = copyHtml(item, "exact", null, false, "", "").replace('<p class="verdict">ถูก</p>', '<p class="verdict">เฉลย</p>');
      say(item.en);
    };
    const rate = r => {
      verdict = r === 3 ? "no" : r === 2 ? "short" : "exact";
      phase = "shown";
      showLive("", "done");
      record(step, item, "s", verdict, kind(), hinted);
      stampIt(); render(); setKeys();
    };
    const mineIt = () => {
      if (verdict !== "no" || !spoken) return;
      verdict = "full"; acceptMine(step, item, "s");
      document.getElementById("stamp").innerHTML = stampHtml("short");
      document.getElementById("coupon").classList.replace("is-no", "is-ok");
      render(); setKeys();
    };
    const practice = () => {
      micBusy(true);
      listen((text, final) => { render(heardHtml(item, text, final)); if (!final) micBusy(true); }, err => { micBusy(false); if (err) render(`<p class="heard">${esc(err)}</p>`); });
    };
    const hint = () => { if (step.check) return; hinted = true; document.getElementById("hint").textContent = hintText(item); };

    if (useMic()) startListen(); else selfMode(Rec ? "" : "เบราว์เซอร์นี้ใช้ไมค์ไม่ได้ พูดออกมาดังๆ แล้วกด Enter ดูเฉลย");
    onKey = e => {
      const k = e.key.toLowerCase();
      if (phase === "listen" || phase === "idle") {
        if (e.key === "Enter" && phase === "listen") { e.preventDefault(); judgeIt(spoken); }
        else if (e.key === "Tab") { e.preventDefault(); hint(); }
        else if (e.key === "Escape") { e.preventDefault(); spoken = ""; judgeIt(""); }
        else if (k === "m" && phase === "idle") startListen();
        return;
      }
      if (phase === "self") {
        if (e.key === "Enter") { e.preventDefault(); reveal(); }
        else if (e.key === "Tab") { e.preventDefault(); hint(); }
        return;
      }
      if (phase === "rate") { if (["1", "2", "3"].includes(e.key)) rate(+e.key); return; }
      if (e.key === "Enter") { e.preventDefault(); next(); }
      else if (k === "r") say(item.en);
      else if (k === "s") say(item.en, true);
      else if (k === "m") practice();
      else if (k === "y") mineIt();
    };
  };

  // --- 3 write: type the English for the Thai ---
  const writeCard = step => {
    const item = ITEMS[step.id];
    const tab = step.check ? [step.check === "week" ? "สอบ" : "วัดผล", "พิมพ์"] : ["ขั้น 3", step.retry ? "พิมพ์ อีกรอบ" : "พิมพ์"];
    const { t0, timed } = cardShell(step, item, tab, `
      <label class="field"><span class="sr">คำตอบภาษาอังกฤษ</span>
        <input class="answer" id="ans" lang="en" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="พิมพ์เป็นภาษาอังกฤษ"></label>
      <p class="hint" id="hint" lang="en"></p>`);
    const ans = document.getElementById("ans");
    const keys = document.getElementById("keys");
    let phase = "type", hinted = false, verdict = null, typed = "", ms = 0;
    const slow = () => timed && ms > FAST_MS;
    const kind = () => verdict === "no" ? "no" : verdict === "short" || hinted ? "short" : slow() ? "late" : "ok";
    const setKeys = () => {
      keys.innerHTML = phase === "type" ? keysRow([["Enter", "ตรวจ"], ...(step.check ? [] : [["Tab", "ใบ้"]]), ["Esc", "ไม่รู้ ดูเฉลย"]])
        : keysRow([["Enter", "ต่อ"], ["R", "ฟัง"], ["S", "ฟังช้า"], ["M", "พูดตาม"], ...(verdict === "no" && typed ? [["Y", "ที่ฉันตอบก็ถูก"]] : [])]);
    };
    ans.focus(); setKeys();

    const render = (extra = "") => {
      document.getElementById("res").innerHTML = copyHtml(item, verdict, typed, slow(), extra,
        `${audioButtons()}${verdict === "no" && typed ? `<button class="btn-line" id="mine">ที่ฉันตอบก็ถูก</button>` : ""}`);
      document.getElementById("again").onclick = () => say(item.en);
      document.getElementById("slowbtn").onclick = () => say(item.en, true);
      document.getElementById("mic").onclick = practice;
      const mine = document.getElementById("mine"); if (mine) mine.onclick = mineIt;
    };
    const check = giveUp => {
      typed = giveUp ? "" : ans.value;
      if (!giveUp && !typed.trim()) return;
      ms = Date.now() - t0;
      clearInterval(tick);
      if (timed) document.getElementById("secs").textContent = (ms / 1000).toFixed(1);
      verdict = giveUp ? "no" : judge(item, typed);
      phase = "shown"; ans.disabled = true;
      record(step, item, "w", verdict, kind(), hinted);
      render();
      document.getElementById("stamp").innerHTML = stampHtml(kind());
      document.getElementById("coupon").classList.add("stamped", verdict === "no" ? "is-no" : "is-ok");
      say(item.en); setKeys();
    };
    const mineIt = () => {
      if (verdict !== "no" || !typed) return;
      verdict = "full"; acceptMine(step, item, "w");
      document.getElementById("stamp").innerHTML = stampHtml("short");
      document.getElementById("coupon").classList.replace("is-no", "is-ok");
      render(); setKeys();
    };
    const practice = () => {
      micBusy(true);
      listen((text, final) => { render(heardHtml(item, text, final)); if (!final) micBusy(true); }, err => { micBusy(false); if (err) render(`<p class="heard">${esc(err)}</p>`); });
    };
    onKey = e => {
      if (phase === "type") {
        if (e.key === "Enter") { e.preventDefault(); check(false); }
        else if (e.key === "Tab") { e.preventDefault(); if (step.check) return; hinted = true; document.getElementById("hint").textContent = hintText(item); }
        else if (e.key === "Escape") { e.preventDefault(); check(true); }
        return;
      }
      const k = e.key.toLowerCase();
      if (e.key === "Enter") { e.preventDefault(); next(); }
      else if (k === "r") say(item.en);
      else if (k === "s") say(item.en, true);
      else if (k === "m") practice();
      else if (k === "y") mineIt();
    };
  };

  // --- 4 chain: say one thing at work that needs two or three chunks learned before. Own wording is fine, the chunks are what count ---
  const chainCard = step => {
    const c = CHAIN[step.id], forms = chainForms(c), isIntro = c.kind === "intro";
    const cards = steps.filter(s => !s.retry), n = cards.indexOf(step) + 1;
    $app.innerHTML = `${book()}
      <main class="wrap stage">
        <article class="coupon card" id="coupon">
          <div class="coupon-main">
            <div class="tabs"><div><span>${isIntro ? "ฝึก" : step.check ? "สอบ" : "ขั้น 4"}</span><b>${isIntro ? "แนะนำตัว" : step.retry ? "ต่อประโยค อีกรอบ" : "ต่อประโยค"}</b></div><div><span>เรื่อง</span><b>${isIntro ? "วันแรก" : c.kind === "meet" ? "ประชุม" : "คุยทั่วไป"}</b></div><div><span>ข้อ</span><b>${step.retry ? "อีกรอบ" : `${n} / ${cards.length}`}</b></div></div>
            ${c.cue ? `<p class="cue"><button class="btn-icon small" id="cueplay" aria-label="ฟังที่เขาพูด">${ICON.play}</button><span>เขาพูดว่า</span> <q lang="en">${esc(c.cue)}</q></p>` : ""}
            ${promptHtml(c.th)}
            <label class="field"><span class="sr">คำตอบภาษาอังกฤษ</span>
              <textarea class="answer chain-ans" id="ans" rows="2" lang="en" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${isIntro ? esc(c.tip) + " แล้วเขียนเป็นภาษาอังกฤษ" : "พิมพ์หรือพูดเป็นภาษาอังกฤษ ต่อให้เป็นเรื่องเดียว"}"></textarea></label>
            <div class="chain-tools"><button class="btn-icon" id="talk">${ICON.mic}<span>พูดแทนพิมพ์</span></button><p class="hint" id="hint"></p></div>
          </div>
          <div class="coupon-stub" id="stub">
            <span class="serial">${c.id.toUpperCase()}</span>
            <span class="stub-label">ใช้ chunk</span>
            <b class="carbon big">${c.use.length}</b>
            <div id="stamp"></div>
          </div>
        </article>
        <section class="copy" id="res"></section>
      </main>
      <div id="keys"></div>`;
    wireQuit();
    const ans = document.getElementById("ans"), keys = document.getElementById("keys");
    let phase = "type", hinted = false, typed = "", hits = [];
    const setKeys = () => {
      keys.innerHTML = phase === "type" ? keysRow([["Enter", "ตรวจ"], ...(step.check ? [] : [["Tab", "ใบ้ chunk"]]), ["Esc", "ไม่รู้ ดูเฉลย"]])
        : keysRow([["Enter", "ต่อ"], ["R", "ฟัง"], ["S", "ฟังช้า"]]);
    };
    const cue = document.getElementById("cueplay"); if (cue) cue.onclick = () => say(c.cue);
    if (c.cue) say(c.cue);
    if (isIntro && S.intro[c.id] && !step.retry) ans.value = S.intro[c.id]; // your last version, to improve
    ans.focus(); setKeys();
    const talk = document.getElementById("talk");
    const talkBusy = on => { talk.classList.toggle("on", on); talk.querySelector("span").textContent = on ? "กำลังฟัง" : "พูดแทนพิมพ์"; };
    talk.onclick = () => {
      if (phase !== "type") return;
      talkBusy(true);
      const before = ans.value.trim();
      listen(text => { ans.value = (before ? before + " " : "") + text; }, err => { talkBusy(false); if (err) document.getElementById("hint").textContent = err; ans.focus(); });
    };
    const hint = () => { if (step.check) return; hinted = true; document.getElementById("hint").innerHTML = `ใช้: ${c.use.map(u => `<b lang="en">${esc(u)}</b>`).join(" + ")}`; };
    const check = giveUp => {
      stopMic(); talkBusy(false);
      typed = giveUp ? "" : ans.value;
      if (!giveUp && !typed.trim()) return;
      const t = norm(typed), l = loose(typed);
      hits = forms.map(fs => !!typed && fs.some(f => has(t, norm(f)) || has(l, loose(f))));
      const got = hits.filter(Boolean).length;
      const verdict = got === hits.length ? "ok" : got ? "short" : "no";
      const kind = verdict === "ok" && hinted ? "short" : verdict;
      phase = "shown"; ans.disabled = true; talk.style.display = "none";
      const key = `chain:${c.id}`;
      if (!(key in results)) {
        results[key] = verdict === "ok"; marks[key] = kind; announce(kind);
        if (isIntro) { if (typed.trim() && verdict !== "no") { S.intro[c.id] = typed.trim(); save(); } } // a line with none of its chunks is not kept as "yours"
        else if (!step.retry && !step.check) { const r = S.chains[c.id] || { n: 0 }; S.chains[c.id] = { n: r.n + 1, ok: verdict === "ok", last: today() }; save(); }
      }
      if (verdict !== "ok" && !step.retry && !step.check && !isIntro) steps.push({ t: "chain", id: c.id, retry: true });
      const label = verdict === "ok" ? (hinted ? "ครบแล้ว รอบหน้าลองไม่ดูใบ้" : "ครบทุก chunk ใช้เป็นแล้ว")
        : verdict === "short" ? "ได้บางส่วน ยังขาด chunk ที่ขีดไว้" : typed ? "ยังไม่ได้ใช้ chunk ที่ฝึก คนพูดกันแบบนี้" : "เฉลย";
      document.getElementById("res").innerHTML = `
        <div class="copy-body ${verdict === "no" ? "no" : "ok"}">
          <p class="verdict">${label}</p>
          <p class="model" lang="en">${isIntro ? `<small class="model-tag">ตัวอย่าง</small> ` : ""}${chainModel(c)}</p>
          <p class="chips">${c.use.map((u, i) => `<span class="chip ${hits[i] ? "hit" : "gap"}" lang="en">${esc(u)}</span>`).join("")}</p>
          <p class="note">ไม่ต้องตรงเฉลยทุกคำ พูดแบบของตัวเองได้ ขอแค่ใช้ chunk ครบ</p>
        </div>
        <div class="copy-tools">
          <button class="btn-icon" id="again">${ICON.play}<span>ฟัง</span></button>
          <button class="btn-icon" id="slowbtn">${ICON.slow}<span>ช้า</span></button>
        </div>`;
      document.getElementById("again").onclick = () => say(c.en);
      document.getElementById("slowbtn").onclick = () => say(c.en, true);
      document.getElementById("stamp").innerHTML = stampHtml(kind);
      document.getElementById("coupon").classList.add("stamped", verdict === "no" ? "is-no" : "is-ok");
      say(c.en); setKeys();
    };
    onKey = e => {
      if (phase === "type") {
        if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); check(false); }
        else if (e.key === "Tab") { e.preventDefault(); hint(); }
        else if (e.key === "Escape") { e.preventDefault(); check(true); }
        return;
      }
      const k = e.key.toLowerCase();
      if (e.key === "Enter") { e.preventDefault(); next(); }
      else if (k === "r") say(c.en);
      else if (k === "s") say(c.en, true);
    };
  };

  // --- ถามตอบ: hear a question with no text, answer out loud before 8 s run out. Any answer that uses the chunks of one model answer counts ---
  // --- cards you made from a YouTube clip: Thai first, flip for the English (and the sentence it came from) ---
  // --- numbers & months: hear a number and pick it, or read digits and flip to the spoken form ---
  const nmCard = step => {
    const c = NM[step.id], cards = steps.filter(s => !s.retry), n = cards.indexOf(step) + 1, hear = c.mode === "hear", choose = c.mode !== "read";
    const key = `nm:${step.id}`;
    $app.innerHTML = `${book()}
      <main class="wrap stage learn">
        <article class="coupon card">
          <div class="coupon-main">
            <div class="tabs"><div><span>ฝึก</span><b>${hear ? "ฟังแล้วเลือก" : choose ? "เลือกจากความหมาย" : "อ่านออกเสียง"}</b></div><div><span>หมวด</span><b>${c.cat}</b></div><div><span>ข้อ</span><b>${step.retry ? "อีกรอบ" : `${n} / ${cards.length}`}</b></div></div>
            <h1 class="prompt"${hear ? "" : ' lang="en"'}>${hear ? "ได้ยินว่าอะไร" : esc(choose ? c.prompt : c.show)}</h1>
            ${choose ? `<ol class="choices">${c.opts.map((o, i) => `<li><button class="choice" data-i="${i}" lang="en"><kbd>${i + 1}</kbd><span>${esc(o.t)}</span></button></li>`).join("")}</ol>` : ""}
            <div id="back"></div>
            <nav class="learn-nav" id="nav">${choose ? "" : `<button class="btn-primary" id="flip">พลิกดูคำอ่าน</button>`}</nav>
          </div>
          <div class="coupon-stub listen-stub">
            <span class="serial">NM·${pad(n)}</span>
            ${choose ? `<button class="play-big" id="again" aria-label="ฟังอีกครั้ง"${hear ? "" : " hidden"}>${ICON.play}</button>` : ""}
            <span class="stub-label" id="stub-label">${hear ? "กดฟังซ้ำได้ ไม่จำกัด" : choose ? "เลือกคำที่ตรงกับความหมาย" : "อ่านออกเสียงก่อน แล้วค่อยพลิก"}</span>
          </div>
        </article>
      </main>
      <div id="keys">${keysRow(hear ? [["1–4", "เลือก"], ["R", "ฟังซ้ำ"], ["S", "ฟังช้า"]] : choose ? [["1–4", "เลือก"]] : [["Space", "พลิก"]])}</div>`;
    wireQuit();
    const answer = () => `<div class="flip"><p class="chunk-line"><b>${sayWords(c.ans)}</b></p>${c.tip ? `<p class="nm-tip">${sayWords(c.tip)}</p>` : ""}</div>`;
    const rate = ok => {
      if (!(key in results)) { results[key] = ok; marks[key] = ok ? "ok" : "no"; }
      if (!ok && !step.retry) steps.push({ t: "nm", id: step.id, retry: true });
      next();
    };
    if (choose) {
      let picked = false;
      const again = document.getElementById("again");
      again.onclick = () => say(c.say);
      const pick = i => {
        if (picked || !c.opts[i]) return; picked = true;
        const ok = c.opts[i].ok;
        if (c.td && !(key in results) && !step.retry) tdGrade(c.td, ok);
        if (!(key in results)) { results[key] = ok; marks[key] = ok ? "ok" : "no"; }
        announce(ok ? "ok" : "no");
        if (!ok && !step.retry) steps.push({ t: "nm", id: step.id, retry: true });
        document.querySelectorAll(".choice").forEach((b, k) => { b.disabled = true; b.classList.toggle("right", c.opts[k].ok); b.classList.toggle("wrong", k === i && !ok); });
        document.getElementById("back").innerHTML = answer(); wireSay(document.getElementById("back"));
        document.getElementById("nav").innerHTML = `<span class="verdict ${ok ? "ok" : "no"}">${ok ? "ถูก" : "ยังไม่ใช่ ข้อนี้จะกลับมาอีกรอบ"}</span><button class="btn-primary" id="fwd"><span>ต่อไป</span>${ICON.fwd}</button>`;
        document.getElementById("keys").innerHTML = keysRow([["Enter", "ต่อไป"], ["R", "ฟัง"], ["S", "ฟังช้า"]]);
        document.getElementById("fwd").onclick = next;
        if (!hear) { again.hidden = false; say(c.say); }
      };
      document.querySelectorAll(".choice").forEach(b => (b.onclick = () => pick(+b.dataset.i)));
      setTimeout(() => { if (screen === "run" && steps[pos] === step) say(c.say); }, 250);
      onKey = e => {
        const k = e.key.toLowerCase();
        if (!picked && /^[1-4]$/.test(e.key)) pick(+e.key - 1);
        else if (picked && e.key === "Enter") { e.preventDefault(); next(); }
        else if (k === "r" && (hear || picked)) say(c.say);
        else if (k === "s" && (hear || picked)) say(c.say, true);
      };
      return;
    }
    let open = false, shown = false;
    const flip = () => flipFx(() => flip0());
    const flip0 = () => {
      if (open) { shown = !shown; setSide(shown); return; }
      open = shown = true;
      document.getElementById("back").innerHTML = answer(); wireSay(document.getElementById("back"));
      document.getElementById("nav").innerHTML = `<button class="btn-line" id="no">${ICON.back}ยังอ่านไม่ถูก</button><button class="btn-primary" id="yes">อ่านถูก${ICON.fwd}</button>`;
      document.getElementById("keys").innerHTML = keysRow([["←", "ยังไม่ถูก"], ["→", "ถูก"], ["R", "ฟัง"], ["S", "ฟังช้า"]]);
      document.getElementById("stub-label").textContent = "ฟังแล้วพูดตาม";
      document.getElementById("no").onclick = () => rate(false);
      document.getElementById("yes").onclick = () => rate(true); addFlipBtn(flip); setSide(true);
      say(c.say);
    };
    document.getElementById("flip").onclick = flip; tapFlip(flip); swipeRate(rate);
    onKey = e => {
      const k = e.key.toLowerCase();
      if (e.key === "Tab" || e.key === " " || (!open && e.key === "Enter")) { e.preventDefault(); flip(); }
      else if (open && (e.key === "1" || e.key === "ArrowLeft")) { e.preventDefault(); rate(false); }
      else if (open && (e.key === "2" || e.key === "ArrowRight" || e.key === "Enter")) { e.preventDefault(); rate(true); }
      else if (open && k === "r") say(c.say);
      else if (open && k === "s") say(c.say, true);
    };
  };

  // --- Test Dev knowledge card: see the front, think, turn it over, say whether you knew it ---
  const tfCard = step => {
    const c = TDI[step.id];
    const cards = steps.filter(s => !s.retry), n = cards.indexOf(step) + 1, latin = c.deck === "testdev" || c.deck === "units";
    $app.innerHTML = `${book()}
      <main class="wrap stage learn">
        <article class="coupon card">
          <div class="coupon-main">
            <div class="tabs"><div><span>วิชา</span><b>Test Dev</b></div><div><span>หมวด</span><b>${esc(deckName(c.deck))}</b></div><div><span>ข้อ</span><b>${step.retry ? "อีกรอบ" : `${n} / ${cards.length}`}</b></div></div>
            <h1 class="prompt"${latin ? ' lang="en"' : ""}>${esc(c.f)}</h1>
            <div id="back"></div>
            <nav class="learn-nav" id="nav"><button class="btn-primary" id="flip">พลิกดูคำตอบ</button></nav>
          </div>
          <div class="coupon-stub listen-stub">
            <span class="serial">TD·${pad(n)}</span>
            <span class="stub-label" id="stub-label">นึกคำตอบในใจก่อน แล้วค่อยพลิก</span>
          </div>
        </article>
      </main>
      <div id="keys">${keysRow([["Space", "พลิก"]])}</div>`;
    wireQuit();
    let open = false, shown = false;
    const sayIt = slow => { const t = tdSay(c); if (t) say(t, slow); };
    const rate = ok => {
      const key = `tf:${step.id}`;
      if (!(key in results)) { results[key] = ok; marks[key] = ok ? "ok" : "no"; }
      if (!step.retry) tdGrade(step.id, ok);
      if (!ok && !step.retry) steps.push({ t: "tf", id: step.id, retry: true });
      next();
    };
    const flip = () => flipFx(() => flip0());
    const flip0 = () => {
      if (open) { shown = !shown; setSide(shown); return; }
      open = shown = true;
      document.getElementById("back").innerHTML = tdBackHtml(c);
      document.getElementById("nav").innerHTML = `<button class="btn-line" id="no">${ICON.back}ยังจำไม่ได้</button><button class="btn-primary" id="yes">จำได้${ICON.fwd}</button>`;
      document.getElementById("keys").innerHTML = keysRow([["←", "ยังจำไม่ได้"], ["→", "จำได้"], ["Space", "พลิก"]].concat(tdSay(c) && c.deck !== "linux" ? [["R", "ฟัง"]] : []));
      document.getElementById("stub-label").textContent = "ตอบตามตรง ใบที่ยังไม่ได้จะกลับมาพรุ่งนี้";
      document.getElementById("no").onclick = () => rate(false);
      document.getElementById("yes").onclick = () => rate(true); addFlipBtn(flip); setSide(true);
      if (c.deck !== "linux") sayIt();
    };
    document.getElementById("flip").onclick = flip; tapFlip(flip); swipeRate(rate);
    onKey = e => {
      const k = e.key.toLowerCase();
      if (e.key === "Tab" || e.key === " " || (!open && e.key === "Enter")) { e.preventDefault(); flip(); }
      else if (open && (e.key === "1" || e.key === "ArrowLeft")) { e.preventDefault(); rate(false); }
      else if (open && (e.key === "2" || e.key === "ArrowRight" || e.key === "Enter")) { e.preventDefault(); rate(true); }
      else if (open && k === "r") sayIt();
    };
  };

  const yfCard = step => {
    const y = S.yt[step.id];
    const cards = steps.filter(s => !s.retry), n = cards.indexOf(step) + 1;
    const hl = (ctx, w) => esc(ctx).replace(new RegExp("(^|[^A-Za-z'])(" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + ")(?![A-Za-z'])", "i"), "$1<mark>$2</mark>");
    $app.innerHTML = `${book()}
      <main class="wrap stage learn">
        <article class="coupon card">
          <div class="coupon-main">
            <div class="tabs"><div><span>ทบทวน</span><b>จาก YouTube</b></div><div><span>ชนิด</span><b>${y.kind === "w" ? "คำ" : "ประโยค"}</b></div><div><span>ข้อ</span><b>${step.retry ? "อีกรอบ" : `${n} / ${cards.length}`}</b></div></div>
            ${y.title ? `<p class="context">${esc(y.title)}</p>` : ""}
            <h1 class="prompt">${esc(y.th || y.en)}</h1>
            <div id="back"></div>
            <nav class="learn-nav" id="nav"><button class="btn-primary" id="flip">พลิกดูคำตอบ</button></nav>
          </div>
          <div class="coupon-stub listen-stub">
            <span class="serial">YT·${pad(n)}</span>
            <span class="stub-label" id="stub-label">นึกเป็นภาษาอังกฤษก่อน แล้วค่อยพลิก</span>
          </div>
        </article>
      </main>
      <div id="keys">${keysRow([["Space", "พลิก"]])}</div>`;
    wireQuit();
    let open = false, shown = false;
    const rate = ok => {
      const key = `yf:${step.id}`;
      if (!(key in results)) { results[key] = ok; marks[key] = ok ? "ok" : "no"; }
      if (!step.retry) { const r = S.yt[step.id]; S.yt[step.id] = { ...r, n: (r.n || 0) + 1, ok, last: today() }; save(); }
      if (!ok && !step.retry) steps.push({ t: "yf", id: step.id, retry: true });
      next();
    };
    const flip = () => flipFx(() => flip0());
    const flip0 = () => {
      if (open) { shown = !shown; setSide(shown); return; }
      open = shown = true;
      document.getElementById("back").innerHTML = `<div class="flip"><p class="chunk-line" lang="en"><b>${esc(y.en)}</b></p>${y.ctx ? `<p class="example" lang="en">${hl(y.ctx, y.en)}</p>` : ""}</div>`;
      document.getElementById("nav").innerHTML = `<button class="btn-line" id="no">${ICON.back}ยังจำไม่ได้</button><button class="btn-primary" id="yes">จำได้${ICON.fwd}</button>`;
      document.getElementById("keys").innerHTML = keysRow([["←", "ยังจำไม่ได้"], ["→", "จำได้"], ["Space", "พลิก"], ["R", "ฟัง"], ["S", "ฟังช้า"]]);
      document.getElementById("stub-label").textContent = "ฟังแล้วพูดตาม";
      document.getElementById("no").onclick = () => rate(false);
      document.getElementById("yes").onclick = () => rate(true); addFlipBtn(flip); setSide(true);
      say(y.ctx || y.en);
    };
    document.getElementById("flip").onclick = flip; tapFlip(flip); swipeRate(rate);
    onKey = e => {
      const k = e.key.toLowerCase();
      if (e.key === "Tab" || e.key === " " || (!open && e.key === "Enter")) { e.preventDefault(); flip(); }
      else if (open && (e.key === "1" || e.key === "ArrowLeft")) { e.preventDefault(); rate(false); }
      else if (open && (e.key === "2" || e.key === "ArrowRight" || e.key === "Enter")) { e.preventDefault(); rate(true); }
      else if (open && k === "r") say(y.ctx || y.en);
      else if (open && k === "s") say(y.ctx || y.en, true);
    };
  };

  // --- question flashcard: read and hear the question, answer in your head or out loud, flip to see two good answers ---
  const qfCard = step => {
    const q = QAI[step.id];
    const cards = steps.filter(s => !s.retry), n = cards.indexOf(step) + 1;
    const kindName = KIND_TH[q.kind];
    $app.innerHTML = `${book()}
      <main class="wrap stage learn">
        <article class="coupon card">
          <div class="coupon-main">
            <div class="tabs"><div><span>ทบทวน</span><b>การ์ดถามตอบ</b></div><div><span>เรื่อง</span><b>${kindName}</b></div><div><span>ข้อ</span><b>${step.retry ? "อีกรอบ" : `${n} / ${cards.length}`}</b></div></div>
            <div class="qa-ask">
              <button class="play-big" id="ask" aria-label="ฟังคำถาม">${ICON.play}</button>
              <div><p class="stub-label">เขาถามว่า</p><p class="qa-q" lang="en">${esc(q.q)}</p><p class="context">${esc(q.qth)}</p></div>
            </div>
            <div id="back"></div>
            <nav class="learn-nav" id="nav"><button class="btn-primary" id="flip">พลิกดูคำตอบ</button></nav>
          </div>
          <div class="coupon-stub listen-stub">
            <span class="serial">${q.id.toUpperCase()}</span>
            <span class="stub-label" id="stub-label">พูดคำตอบออกมาก่อน แล้วค่อยพลิก</span>
          </div>
        </article>
      </main>
      <div id="keys">${keysRow([["Space", "พลิก"], ["R", "ฟังคำถาม"]])}</div>`;
    wireQuit();
    document.getElementById("ask").onclick = () => say(q.q);
    let open = false, shown = false;
    const rate = ok => {
      const key = `qf:${q.id}`;
      if (!(key in results)) { results[key] = ok; marks[key] = ok ? "ok" : "no"; }
      if (!ok && !step.retry) steps.push({ t: "qf", id: q.id, retry: true });
      next();
    };
    const flip = () => flipFx(() => flip0());
    const flip0 = () => {
      if (open) { shown = !shown; setSide(shown); return; }
      open = shown = true;
      document.getElementById("back").innerHTML = `<div class="flip">
          <p class="stub-label">ตอบได้แบบนี้</p>
          <ol class="qa-answers">${q.a.map((a, i) => `<li><b class="n">${i + 1}</b><button class="btn-icon small" data-a="${i}" aria-label="ฟังคำตอบแบบ ${i + 1}">${ICON.play}</button><span lang="en">${chainModel(a)}</span></li>`).join("")}</ol>
        </div>`;
      document.querySelectorAll("[data-a]").forEach(b => (b.onclick = () => say(q.a[+b.dataset.a].en)));
      document.getElementById("nav").innerHTML = `<button class="btn-line" id="no">${ICON.back}ยังตอบไม่ได้</button><button class="btn-primary" id="yes">ตอบได้${ICON.fwd}</button>`;
      document.getElementById("keys").innerHTML = keysRow([["←", "ยังตอบไม่ได้"], ["→", "ตอบได้"], ["Space", "พลิก"], ["1", "ฟังแบบ 1"], ["2", "ฟังแบบ 2"], ["R", "ฟังคำถาม"]]);
      document.getElementById("stub-label").textContent = "ฟังแล้วพูดตาม";
      document.getElementById("no").onclick = () => rate(false);
      document.getElementById("yes").onclick = () => rate(true); addFlipBtn(flip); setSide(true);
      say(q.a[0].en);
    };
    document.getElementById("flip").onclick = flip; tapFlip(flip); swipeRate(rate);
    say(q.q);
    onKey = e => {
      const k = e.key.toLowerCase();
      if (e.key === "Tab" || e.key === " " || (!open && e.key === "Enter")) { e.preventDefault(); flip(); }
      else if (open && e.key === "ArrowLeft") { e.preventDefault(); rate(false); }
      else if (open && (e.key === "ArrowRight" || e.key === "Enter")) { e.preventDefault(); rate(true); }
      else if (open && (e.key === "1" || e.key === "2")) say(q.a[+e.key - 1].en);
      else if (k === "r") say(q.q);
    };
  };

  const qaCard = step => {
    const q = QAI[step.id];
    const cards = steps.filter(s => !s.retry), n = cards.indexOf(step) + 1;
    const kindName = KIND_TH[q.kind];
    $app.innerHTML = `${book()}
      <main class="wrap stage">
        <article class="coupon card" id="coupon">
          <div class="coupon-main">
            <div class="tabs"><div><span>ฝึก</span><b>${step.retry ? "ถามตอบ อีกรอบ" : "ถามตอบ"}</b></div><div><span>เรื่อง</span><b>${kindName}</b></div><div><span>ข้อ</span><b>${step.retry ? "อีกรอบ" : `${n} / ${cards.length}`}</b></div></div>
            <div class="qa-ask">
              <button class="play-big" id="ask" aria-label="ฟังคำถามอีกครั้ง">${ICON.play}</button>
              <div><p class="stub-label">เขาถามว่า</p><p class="qa-q" id="qtext" lang="en">${step.retry ? esc(q.q) : "ฟังให้ดี แล้วตอบเลย"}</p><p class="context" id="qth" ${step.retry ? "" : "hidden"}>${esc(q.qth)}</p></div>
            </div>
            <label class="field"><span class="sr">คำตอบ</span>
              <textarea class="answer chain-ans" id="ans" rows="1" lang="en" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="พูดตอบ หรือพิมพ์ก็ได้"></textarea></label>
            <div class="chain-tools"><button class="btn-icon" id="talk">${ICON.mic}<span>พูดตอบ</span></button><p class="hint" id="hint"></p></div>
          </div>
          <div class="coupon-stub" id="stub">
            <span class="serial">${q.id.toUpperCase()}</span>
            <span class="stub-label">ตอบภายใน</span>
            <b class="carbon big" id="secs">8</b>
            <div id="stamp"></div>
          </div>
        </article>
        <section class="copy" id="res"></section>
      </main>
      <div id="keys"></div>`;
    wireQuit();
    const ans = document.getElementById("ans"), keys = document.getElementById("keys"), talk = document.getElementById("talk"), secs = document.getElementById("secs");
    let phase = "listen", t0 = 0, ms = 0, shownQ = !!step.retry, typed = "", verdict = null, best = null;
    const setKeys = () => {
      keys.innerHTML = phase !== "shown" ? keysRow([["M", "พูดตอบ"], ["Enter", "ตรวจ"], ["R", "ฟังคำถามอีกที"], ["Tab", "ดูคำถาม"], ["Esc", "ไม่รู้ ดูเฉลย"]])
        : keysRow([["Enter", "ต่อ"], ["R", "ฟังคำถาม"], ["1", "คำตอบแบบ 1"], ["2", "คำตอบแบบ 2"], ...(verdict === "no" && typed ? [["Y", "ที่ฉันตอบก็ถูก"]] : [])]);
    };
    // the clock starts when the question has been said, like in a real talk
    const startClock = () => {
      if (t0 || phase !== "listen" || !ans.isConnected) return;
      t0 = Date.now(); phase = "answer";
      tick = setInterval(() => { const left = Math.max(0, QA_MS - (Date.now() - t0)); secs.textContent = Math.ceil(left / 1000); if (!left) secs.classList.add("over"); }, 100);
      if (Rec && !micBroken) answerByVoice();
    };
    const ask = () => { const u = say(q.q); if (u) { u.onend = startClock; setTimeout(startClock, 6000); } else startClock(); };
    const showQ = () => { shownQ = true; document.getElementById("qtext").textContent = q.q; document.getElementById("qth").hidden = false; };
    const talkBusy = on => { talk.classList.toggle("on", on); talk.querySelector("span").textContent = on ? "กำลังฟัง" : "พูดตอบ"; };
    const answerByVoice = () => {
      if (phase === "shown") return;
      if (!t0) startClock();
      talkBusy(true);
      listen((text, final) => { ans.value = text; if (final && text.trim()) check(false); }, err => { talkBusy(false); if (err) document.getElementById("hint").textContent = err; });
    };
    const scoreOf = (a, t, l) => a.use.filter(u => { const it = ITEMS[CHUNK_ID[u.toLowerCase()]]; return [it.chunk, ...(it.also || []), ...(it.short ? [it.short] : [])].some(f => has(t, norm(f)) || has(l, loose(f))); }).length / a.use.length;
    const render = () => {
      const label = verdict === "ok" ? "ตอบทัน ใช้ chunk ครบ" : verdict === "late" ? "ตอบถูก แต่ยังช้า ลองพูดคำตอบให้ติดปาก"
        : verdict === "short" ? "เกือบแล้ว ใช้ chunk ยังไม่ครบ" : verdict === "mine" ? "โอเค นับว่าถูก" : typed ? "ตอบได้ แต่ยังไม่ได้ใช้ chunk ที่เรียน ลองตอบแบบนี้" : "ตอบแบบนี้ได้เลย";
      document.getElementById("res").innerHTML = `
        <div class="copy-body ${verdict === "no" ? "no" : "ok"}">
          <p class="verdict">${label}</p>
          ${typed ? `<p class="heard">คุณตอบ: <span lang="en">${esc(typed)}</span></p>` : ""}
          <ol class="qa-answers">${q.a.map((a, i) => `<li class="${best === i ? "best" : ""}"><b class="n">${i + 1}</b><button class="btn-icon small" data-a="${i}" aria-label="ฟังคำตอบแบบ ${i + 1}">${ICON.play}</button><span lang="en">${chainModel(a)}</span></li>`).join("")}</ol>
          <p class="note">คำตอบไม่ต้องตรงเป๊ะ ขอแค่เริ่มพูดได้ทันและใช้ chunk ที่ขีดไว้</p>
        </div>
        <div class="copy-tools">${verdict === "no" && typed ? `<button class="btn-line" id="mine">ที่ฉันตอบก็ถูก</button>` : ""}</div>`;
      document.querySelectorAll("[data-a]").forEach(b => (b.onclick = () => say(q.a[+b.dataset.a].en)));
      const mine = document.getElementById("mine"); if (mine) mine.onclick = mineIt;
    };
    const check = giveUp => {
      if (phase === "shown") return;
      typed = giveUp ? "" : ans.value.trim();
      if (!giveUp && !typed) return;
      stopMic(); talkBusy(false); clearInterval(tick);
      ms = t0 ? Date.now() - t0 : 0;
      const t = norm(typed), l = loose(typed);
      const scores = q.a.map(a => (typed ? scoreOf(a, t, l) : 0));
      const top = Math.max(...scores); best = typed && top > 0 ? scores.indexOf(top) : null;
      verdict = top === 1 ? (ms > QA_MS || shownQ ? "late" : "ok") : top > 0 ? "short" : "no";
      phase = "shown"; ans.disabled = true; talk.style.display = "none"; showQ();
      const key = `qa:${q.id}`, right = verdict !== "no";
      if (!(key in results)) {
        results[key] = right; marks[key] = verdict; announce(verdict);
        if (!step.retry) { const r = S.qa[q.id] || { n: 0 }; S.qa[q.id] = { n: r.n + 1, ok: verdict === "ok", last: today() }; save(); }
      }
      if (verdict !== "ok" && !step.retry) steps.push({ t: "qa", id: q.id, retry: true });
      render();
      document.getElementById("stamp").innerHTML = stampHtml(verdict === "mine" ? "short" : verdict);
      document.getElementById("coupon").classList.add("stamped", verdict === "no" ? "is-no" : "is-ok");
      say(q.a[best ?? 0].en); setKeys();
    };
    const mineIt = () => {
      if (verdict !== "no" || !typed) return;
      verdict = "mine"; results[`qa:${q.id}`] = true; marks[`qa:${q.id}`] = "short";
      const again = steps.findIndex((s, i) => i > pos && s.retry && s.id === q.id && s.t === "qa"); if (again > pos) steps.splice(again, 1);
      document.getElementById("stamp").innerHTML = stampHtml("short");
      document.getElementById("coupon").classList.replace("is-no", "is-ok");
      render(); setKeys();
    };
    document.getElementById("ask").onclick = () => say(q.q);
    talk.onclick = answerByVoice;
    setKeys();
    setTimeout(ask, 300);
    onKey = e => {
      const k = e.key.toLowerCase();
      if (phase !== "shown") {
        if (e.target === ans && !["Enter", "Escape", "Tab"].includes(e.key)) { if (!t0) startClock(); return; }
        if (e.key === "Enter") { e.preventDefault(); check(false); }
        else if (e.key === "Escape") { e.preventDefault(); check(true); }
        else if (e.key === "Tab") { e.preventDefault(); showQ(); }
        else if (k === "r") say(q.q);
        else if (k === "m") answerByVoice();
        return;
      }
      if (e.key === "Enter") { e.preventDefault(); next(); }
      else if (k === "r") say(q.q);
      else if (e.key === "1" || e.key === "2") say(q.a[+e.key - 1].en);
      else if (k === "y") mineIt();
    };
  };
  show();
}

// ---------- YouTube: paste a transcript, pick sentences and words, study them as flashcards ----------
const YT_MAX = 300;
// "0:12", "1:02:03" lines and "[Music]" are noise; what is left is cut into sentences (captions often have no full stops)
function parseTranscript(raw) {
  const parts = [];
  for (let l of raw.replace(/\r/g, "").split("\n")) {
    l = l.trim();
    if (!l || /^\d{1,2}(:\d{2}){1,2}$/.test(l)) continue;
    l = l.replace(/^\d{1,2}(:\d{2}){1,2}\s+/, "").replace(/\[[^\]]*\]|\([^)]*\)|[♪♫]/g, "").trim();
    if (l) parts.push(l);
  }
  const text = parts.join(" ").replace(/\s+/g, " ");
  const out = [];
  for (const sent of text.match(/[^.!?]+[.!?]+["')\]]*|[^.!?]+$/g) || []) {
    const words = sent.trim().split(" ");
    for (let i = 0; i < words.length; i += 14) out.push(words.slice(i, i + 14).join(" ")); // long run-on caption: cut every 14 words
  }
  const seen = new Set();
  return out.map(x => x.replace(/^[\s,;:-]+/, "").trim()).filter(x => x.split(" ").length >= 3 && /[A-Za-z]/.test(x) && !seen.has(x.toLowerCase()) && seen.add(x.toLowerCase())).slice(0, YT_MAX);
}
// free machine translation (MyMemory); an empty answer means "type it yourself"
async function translateTh(text) {
  try {
    const r = await fetch("https://api.mymemory.translated.net/get?langpair=en|th&q=" + encodeURIComponent(text), { signal: AbortSignal.timeout(9000) });
    const j = await r.json(), t = j?.responseData?.translatedText || "";
    return !r.ok || +j.responseStatus !== 200 || /MYMEMORY|QUERY LENGTH|PLEASE SELECT/i.test(t) ? "" : t;
  } catch { return ""; }
}
function pickYt(n = 15) {
  const rank = c => (c.n ? (c.ok ? 2 : 1) : 0);
  return shuffle(Object.keys(S.yt)).sort((a, b) => rank(S.yt[a]) - rank(S.yt[b]) || (S.yt[a].last || "").localeCompare(S.yt[b].last || "")).slice(0, n);
}
// --- numbers & months drill: spoken forms are built here, nothing is stored ---
// every English word in a text becomes a button that reads it aloud
const sayWords = s => String(s).split(/([A-Za-z][A-Za-z'’-]*)/).map((p, i) => (i % 2 ? `<button type="button" class="sw" lang="en" data-say="${esc(p)}">${esc(p)}</button>` : esc(p))).join("");
const wireSay = root => root.querySelectorAll("[data-say]").forEach(b => (b.onclick = () => say(b.dataset.say)));
const ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"];
const TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"];
const below100 = n => (n < 20 ? ONES[n] : TENS[Math.floor(n / 10)] + (n % 10 ? "-" + ONES[n % 10] : ""));
const below1000 = n => [n >= 100 ? ONES[Math.floor(n / 100)] + " hundred" : "", n % 100 ? below100(n % 100) : ""].filter(Boolean).join(" ");
const numWords = n => {
  if (n === 0) return "zero";
  const p = [];
  [[1e9, "billion"], [1e6, "million"], [1e3, "thousand"]].forEach(([v, w]) => { if (n >= v) { p.push(below1000(Math.floor(n / v)) + " " + w); n %= v; } });
  if (n) p.push(below1000(n));
  return p.join(" ");
};
const yearWords = n => {
  const h = Math.floor(n / 100), r = n % 100;
  if (n >= 2000 && n < 2010) return "two thousand" + (r ? " " + ONES[r] : "");
  return below100(h) + " " + (r === 0 ? "hundred" : r < 10 ? "oh " + ONES[r] : below100(r));
};
const ORD_IRR = { 1: "first", 2: "second", 3: "third", 5: "fifth", 8: "eighth", 9: "ninth", 12: "twelfth" };
const ordWords = n => {
  if (ORD_IRR[n]) return ORD_IRR[n];
  if (n < 20) return ONES[n] + "th";
  if (n % 10 === 0) return TENS[n / 10].replace("y", "ieth");
  return TENS[Math.floor(n / 10)] + "-" + ordWords(n % 10);
};
const ordSuffix = n => (n % 100 >= 11 && n % 100 <= 13 ? "th" : { 1: "st", 2: "nd", 3: "rd" }[n % 10] || "th");
const MONTHS = [["January", "มกราคม", "แจน-นู-แอ-รี"], ["February", "กุมภาพันธ์", "เฟบ-รู-แอ-รี"], ["March", "มีนาคม", "มาร์ช"], ["April", "เมษายน", "เอ-เประล"], ["May", "พฤษภาคม", "เม"], ["June", "มิถุนายน", "จูน"], ["July", "กรกฎาคม", "จู-ไล"], ["August", "สิงหาคม", "ออ-เกิสต์"], ["September", "กันยายน", "เซพ-เทม-เบอร์"], ["October", "ตุลาคม", "ออค-โท-เบอร์"], ["November", "พฤศจิกายน", "โน-เวม-เบอร์"], ["December", "ธันวาคม", "ดี-เซม-เบอร์"]];
const MONTH_MIX = [[5, 6], [2, 4], [3, 7], [8, 9, 10, 11]]; // months that sound alike (index): Jun/Jul, Mar/May, Apr/Aug, Sep-Dec
const fmtN = n => n.toLocaleString("en-US");
const TEEN_TY = [12, 13, 14, 15, 16, 17, 18, 19, 20, 30, 40, 50, 60, 70, 80, 90];
const tipFor = n => {
  const r = n % 100;
  return r >= 13 && r <= 19 ? `${ONES[r]} เน้นพยางค์ท้าย "teen" ออกเสียงยาว ถ้าเน้นหน้าจะกลายเป็น ${TENS[r % 10] || "ty"}`
    : r >= 20 && r % 10 === 0 ? `${TENS[r / 10]} เน้นพยางค์หน้า ท้าย "ty" สั้นเบา ถ้าลงท้ายยาวจะกลายเป็น ${ONES[10 + r / 10] || "teen"}`
    : r === 12 ? "twelve (12) ไม่ใช่ twenty (20) เสียงท้ายต่างกัน" : "";
};
// numbers a listener could mix up with n
const confuse = n => {
  const r = n % 100, b = n - r, c = new Set();
  if (r >= 13 && r <= 19) c.add(b + (r % 10) * 10);
  if (r >= 20 && r % 10 === 0 && r / 10 >= 3) c.add(b + 10 + r / 10);
  if (r === 12) c.add(b + 20); if (r === 20) c.add(b + 12);
  if (r >= 21 && r % 11) c.add(b + (r % 10) * 10 + Math.floor(r / 10));
  if (n >= 1000 && n % 100 === 0) { c.add(n * 10); c.add(n / 10); }
  if (n >= 100 && n < 1000) { c.add(n * 10); c.add(Math.floor(n / 10) * 10 + (n % 10)); }
  c.add(n + 10); c.add(n - 10 > 0 ? n - 10 : n + 20);
  c.delete(n);
  return [...c].filter(x => x > 0);
};
let NM = {};
const nmNum = (n, mode, cat) => {
  const words = numWords(n), id = "n" + Object.keys(NM).length;
  if (mode === "read") return (NM[id] = { mode, cat, show: fmtN(n), say: words, ans: words, label: fmtN(n), tip: tipFor(n) });
  const opts = [n, ...shuffle(confuse(n)).slice(0, 3)];
  for (let k = 1; opts.length < 4; k++) if (!opts.includes(n + k * 7)) opts.push(n + k * 7);
  return (NM[id] = { mode, cat, say: words, ans: `${fmtN(n)} อ่านว่า ${words}`, label: fmtN(n), tip: tipFor(n), opts: shuffle(opts.map(x => ({ t: fmtN(x), ok: x === n }))) });
};
const nmMonthHear = () => {
  const m = Math.floor(Math.random() * 12), id = "n" + Object.keys(NM).length;
  const mates = (MONTH_MIX.find(g => g.includes(m)) || []).filter(x => x !== m);
  const others = shuffle([...Array(12).keys()].filter(x => x !== m && !mates.includes(x)));
  const pick = [m, ...shuffle(mates).slice(0, 2), ...others].slice(0, 4);
  return (NM[id] = { mode: "hear", cat: "เดือน", say: MONTHS[m][0], ans: `${MONTHS[m][0]} คือเดือน${MONTHS[m][1]}`, label: MONTHS[m][0], tip: `ออกเสียงว่า "${MONTHS[m][2]}"`, opts: shuffle(pick.map(x => ({ t: `${MONTHS[x][0]} · ${MONTHS[x][1]}`, ok: x === m }))) });
};
const nmDateRead = () => {
  const m = Math.floor(Math.random() * 12), d = 1 + Math.floor(Math.random() * 31), id = "n" + Object.keys(NM).length;
  return (NM[id] = { mode: "read", cat: "วันที่", show: `${MONTHS[m][0]} ${d}`, say: `${MONTHS[m][0]} ${ordWords(d)}`, ans: `${MONTHS[m][0]} ${ordWords(d)} หรือ the ${ordWords(d)} of ${MONTHS[m][0]}`, label: `${MONTHS[m][0]} ${d}${ordSuffix(d)}`, tip: `เดือน "${MONTHS[m][2]}" วันที่พูดเป็นลำดับที่ (${d}${ordSuffix(d)}) ไม่ใช่เลขธรรมดา` });
};
const nmYearRead = y => { const id = "n" + Object.keys(NM).length; return (NM[id] = { mode: "read", cat: "ปี", show: String(y), say: yearWords(y), ans: yearWords(y), label: String(y), tip: "ปีอ่านเป็นคู่ เช่น 1998 = nineteen ninety-eight ยกเว้นปี 2000–2009 อ่าน two thousand …" }); };
const nmPrice = n => { const id = "n" + Object.keys(NM).length; return (NM[id] = { mode: "read", cat: "ราคา", show: "$" + fmtN(n), say: numWords(n) + " dollars", ans: numWords(n) + " dollars", label: "$" + fmtN(n), tip: "" }); };
const BIG = [1500, 15000, 150000, 2500, 25000, 250000, 3200, 32000, 320000, 1000, 10000, 100000, 1000000, 4800, 48000, 480000, 7600, 76000, 760000, 999999];
const nmSession = mode => {
  NM = {};
  const tt = shuffle([...TEEN_TY]);
  const hund = () => (1 + Math.floor(Math.random() * 9)) * 100 + shuffle([...TEEN_TY])[0];
  const cards = mode === "hear"
    ? [...tt.slice(0, 5).map(n => nmNum(n, "hear", "เลขสองหลัก")), nmNum(hund(), "hear", "เลขร้อย"), nmNum(hund(), "hear", "เลขร้อย"), ...shuffle([...BIG]).slice(0, 2).map(n => nmNum(n, "hear", "พัน หมื่น แสน")), nmMonthHear(), nmMonthHear(), nmMonthHear()]
    : [...shuffle([...BIG]).slice(0, 4).map(n => nmNum(n, "read", "พัน หมื่น แสน")), nmNum(hund(), "read", "เลขร้อย"), nmNum(tt[0], "read", "เลขสองหลัก"), nmNum(tt[1], "read", "เลขสองหลัก"), nmYearRead(shuffle([2027, 2026, 2000, 2005, 2010, 2019, 1998, 1990])[0]), nmYearRead(shuffle([2024, 2008, 2012, 1985, 2021])[0]), nmPrice(shuffle([1250, 3400, 15000, 99, 2450])[0]), nmDateRead(), nmDateRead()];
  run(cards.map((_, i) => ({ t: "nm", id: "n" + i })), { kind: "nums" });
};
function nmPage() {
  stopMic(); screen = "nm"; setTitle("ตัวเลขและเดือน");
  const pairs = [13, 14, 15, 16, 17, 18, 19].map(n => `<tr><td><b>${n}</b> ${sayWords(ONES[n])}</td><td class="nm-stress"><span lang="en">${ONES[n].replace(/teen$/, "")}<b>TEEN</b></span></td><td><b>${(n % 10) * 10}</b> ${sayWords(TENS[n % 10])}</td><td class="nm-stress"><span lang="en"><b>${TENS[n % 10].replace(/ty$/, "").toUpperCase()}</b>ty</span></td></tr>`).join("");
  $app.innerHTML = `${topbar(`<a href="#" id="quit">${ICON.back}<span>หน้าแรก</span></a>`)}
    <main class="wrap summary yt-page">
      <div class="summary-head"><div><h1>ตัวเลขและเดือน</h1><p class="route-note">ฟังแล้วแยกให้ออกระหว่าง 13 กับ 30, 15 กับ 50 อ่านเลขใหญ่ถึงล้าน ปี ราคา และวันที่</p></div></div>
      <section class="yt-box">
        <div class="go-row"><button class="btn-primary" id="nm-hear">ฟังแล้วเลือก · 12 ข้อ</button><button class="btn-line" id="nm-read">อ่านแล้วพลิกดูคำอ่าน · 12 ข้อ</button></div>
        <h2 class="nm-h">เลขที่ฟังสับสนบ่อย</h2>
        <table class="nm-table"><thead><tr><th>เลข -teen</th><th>เน้นท้าย</th><th>เลข -ty</th><th>เน้นหน้า</th></tr></thead><tbody>${pairs}</tbody></table>
        <p class="nm-note">teen เน้นพยางค์ท้ายและลากยาว ty เน้นพยางค์หน้าและท้ายสั้นเบา ในประโยคจริงเสียงสั้นลง ให้ดูตัวเลขที่ตามมา เช่น "fifteen minutes" กับ "fifty minutes" ในที่ประชุม</p>
        <h2 class="nm-h">อ่านเลขใหญ่</h2>
        <ul class="nm-list"><li><b>1,500</b> อ่านว่า one thousand five hundred หรือพูดสั้นๆ ว่า fifteen hundred ก็ได้</li><li><b>15,000</b> อ่านว่า fifteen thousand</li><li><b>150,000</b> อ่านว่า one hundred fifty thousand</li><li><b>1,000,000</b> อ่านว่า one million และเมื่อมีตัวเลขนำหน้า ไม่ต้องใส่ s ท้าย thousand หรือ million</li><li>ปี <b>2027</b> อ่านว่า twenty twenty-seven ส่วนปี <b>2005</b> อ่านว่า two thousand five</li></ul>
        <h2 class="nm-h">เดือน</h2>
        <table class="nm-table nm-months"><tbody>${MONTHS.map(m => `<tr><td><span lang="en"><b>${m[0]}</b></span></td><td>${m[1]}</td><td class="nm-stress">${m[2]}</td><td><button class="btn-icon small" data-say="${m[0]}" aria-label="ฟัง ${m[0]}">${ICON.play}</button></td></tr>`).join("")}</tbody></table>
        <p class="nm-note">วันที่พูดเป็นลำดับที่ เช่น March 3 อ่านว่า March third และ 22 อ่านว่า twenty-second</p>
      </section>
    </main>`;
  document.getElementById("quit").onclick = e => { e.preventDefault(); home(); };
  wireSay($app);
  document.getElementById("nm-hear").onclick = () => nmSession("hear");
  document.getElementById("nm-read").onclick = () => nmSession("read");
  $app.querySelectorAll("[data-say]").forEach(b => (b.onclick = () => say(b.dataset.say)));
  onKey = e => { if (e.key === "Escape") home(); };
  window.scrollTo(0, 0);
}

// --- look-alike words (data/confusables.js) ---
const cfSession = (mode, groups = CONFUSABLES) => {
  NM = {};
  const pool = shuffle(groups.flatMap(g => g.words.map(w => ({ ...w, g })))).slice(0, 12);
  const cards = pool.map(x => {
    const id = "n" + Object.keys(NM).length, line = `${x.w} อ่านว่า ${x.th} แปลว่า ${x.meaning_th}`;
    if (mode === "read") return (NM[id] = { mode: "read", cat: "คำคล้าย", mean: x.meaning_th, show: x.w, say: x.w, ans: line, label: x.w, tip: x.g.tip_th });
    return (NM[id] = { mode: "mean", cat: "คำคล้าย", mean: x.meaning_th, prompt: x.meaning_th, say: x.w, ans: line, label: x.w, tip: x.g.tip_th, opts: shuffle(x.g.words.map(o => ({ t: o.w, ok: o.w === x.w }))) });
  });
  run(cards.map((_, i) => ({ t: "nm", id: "n" + i })), { kind: "nums" });
};
let cfCat = "พ้องเสียงที่เจอบ่อย";
function cfPage() {
  stopMic(); screen = "nm"; setTitle("คำที่เขียนคล้ายกัน");
  const ORDER = ["พ้องเสียงที่เจอบ่อย", "คล้ายกันในชีวิตประจำวัน", "เสียงเหมือนกัน", "สระสั้น-ยาว", "เสียง r l th", "ท้ายคำ s / z", "คำในงาน", "อื่นๆ"], ALL = "ทั้งหมด";
  const cats = ORDER.filter(c => CONFUSABLES.some(g => g.cat === c));
  if (cfCat !== ALL && !cats.includes(cfCat)) cfCat = cats[0];
  const card = g => `<article class="cf-row"><div class="cf-ws">${g.words.map(w => `<div class="cf-w"><span class="cf-en">${sayWords(w.w)}<button class="btn-icon small" data-say="${esc(w.w)}" aria-label="ฟัง ${esc(w.w)}">${ICON.play}</button></span><span class="cf-th">${esc(w.th)}</span><span class="cf-mean">${sayWords(w.meaning_th)}</span></div>`).join("")}</div><p class="cf-tip">${sayWords(g.tip_th)}</p></article>`;
  $app.innerHTML = `${topbar(`<a href="#" id="quit">${ICON.back}<span>หน้าแรก</span></a>`)}
    <main class="wrap summary cf-page">
      <div class="summary-head"><div><h1>คำที่เขียนคล้ายกัน</h1><p class="route-note">คำคู่ที่หน้าตาคล้ายหรือเสียงใกล้กัน ${CONFUSABLES.length} ชุด เลือกหมวดหรือค้นหา กดคำเพื่อฟังเสียง แล้วฝึกจากชุดที่เห็นอยู่</p></div></div>
      <div class="cf-bar">
        <label class="cf-search"><span class="sr">ค้นหาคำหรือความหมาย</span><input id="cf-q" type="search" autocomplete="off" spellcheck="false" placeholder="ค้นหาคำ หรือความหมาย เช่น week, อ่อนแอ"></label>
        <div class="cf-chips" id="cf-chips" role="group" aria-label="หมวด">${[...cats, ALL].map(c => `<button type="button" class="cf-chip" data-c="${esc(c)}" aria-pressed="false">${esc(c)}<small>${c === ALL ? CONFUSABLES.length : CONFUSABLES.filter(g => g.cat === c).length}</small></button>`).join("")}</div>
        <div class="cf-go"><button class="btn-primary" id="cf-mean">ทายคำจากความหมาย</button><button class="btn-line" id="cf-read">อ่านแล้วพลิกดูเสียง</button><span class="hint" id="cf-count"></span></div>
      </div>
      <div class="cf-head" aria-hidden="true"><div class="cf-hl"><span>คำ</span><span>คำอ่าน</span><span>ความหมาย</span></div><span>วิธีแยก</span></div>
      <div class="cf-grid" id="cf-list"></div>
    </main>`;
  let shown = [];
  const draw = () => {
    const q = document.getElementById("cf-q").value.trim().toLowerCase();
    shown = CONFUSABLES.filter(g => q ? g.words.some(w => w.w.toLowerCase().includes(q) || w.meaning_th.toLowerCase().includes(q) || w.th.includes(q)) : cfCat === ALL || g.cat === cfCat);
    $app.querySelectorAll(".cf-chip").forEach(b => b.setAttribute("aria-pressed", String(!q && b.dataset.c === cfCat)));
    document.getElementById("cf-list").innerHTML = shown.length ? shown.map(card).join("") : `<p class="cf-none">ไม่พบคำที่ค้นหา ลองพิมพ์ส่วนหนึ่งของคำ เช่น "we" หรือความหมายภาษาไทย</p>`;
    document.getElementById("cf-count").textContent = q ? `พบ ${shown.length} ชุด ฝึกจากชุดที่พบได้เลย` : `${shown.length} ชุด ฝึกจากหมวดนี้ได้เลย`;
    ["cf-mean", "cf-read"].forEach(id => (document.getElementById(id).disabled = !shown.length));
    wireSay(document.getElementById("cf-list"));
  };
  document.getElementById("quit").onclick = e => { e.preventDefault(); home(); };
  document.getElementById("cf-q").oninput = draw;
  $app.querySelectorAll(".cf-chip").forEach(b => (b.onclick = () => { cfCat = b.dataset.c; document.getElementById("cf-q").value = ""; draw(); }));
  document.getElementById("cf-mean").onclick = () => cfSession("mean", shown);
  document.getElementById("cf-read").onclick = () => cfSession("read", shown);
  onKey = e => { if (e.key === "Escape") home(); };
  draw();
  window.scrollTo(0, 0);
}

// ---------- second subject: Test Dev knowledge (data/testdev.js), its own progress in S.td ----------
const TDC = [...(window.TD || [])], TDI = Object.fromEntries(TDC.map(c => [c.id, c]));
// the learner's own cards (words heard at work) live in S.tdMine and join the deck list as the "mine" category
const tdSyncMine = () => {
  for (let i = TDC.length - 1; i >= 0; i--) if (TDC[i].deck === "mine") { delete TDI[TDC[i].id]; TDC.splice(i, 1); }
  for (const m of S.tdMine || []) { const c = { ...m, deck: "mine", sub: "" }; TDC.push(c); TDI[c.id] = c; }
};
// each category splits into topics; a play key is "all", a category id, or "category/topic"
const TD_SUBS = {
  testdev: [["method", "วิธีทดสอบและฟิกซ์เจอร์"], ["line", "สายการผลิตและขั้นตอนงาน"], ["quality", "ผลทดสอบ ยีลด์ และคุณภาพ"], ["safety", "ความปลอดภัย"], ["server", "เซิร์ฟเวอร์ ไฟ และสัญญาณความเร็วสูง"]],
  linux: [["files", "ไฟล์ โฟลเดอร์ และสิทธิ์"], ["logs", "อ่านล็อกและค้นหา"], ["xfer", "ส่งไฟล์และข้อมูลทดสอบ"], ["sys", "โปรเซส ดิสก์ เซอร์วิส และเวลา"], ["hw", "ฮาร์ดแวร์ USB และ BMC"], ["net", "เครือข่าย"]],
  units: [["base", "หน่วยพื้นฐาน"], ["signal", "สัญญาณและข้อมูล"], ["prefix", "คำนำหน้า p n µ m k M G"], ["calc", "แปลงหน่วยและคำนวณ"]],
  wires: [["meter", "มิเตอร์และสายวัด"], ["atx", "สาย ATX ของพาวเวอร์ซัพพลาย"], ["thai", "สายไฟบ้านไทย"]],
  mine: [],
};
const tdPool = key => { if (key === "start") return TDC.filter(c => c.lv === 1); const [d, sub] = key.split("/"); return TDC.filter(c => (key === "all" || c.deck === d) && (!sub || c.sub === sub)); };
const TD_DECKS = [["testdev", "ศัพท์ Test Dev", "คำที่ได้ยินทุกวันในไลน์ทดสอบ"], ["linux", "คำสั่ง Linux", "อยากทำอะไรบนเครื่องทดสอบ แล้วพิมพ์อะไร"], ["units", "หน่วยและคำนำหน้า", "V A Ω และ k m µ ที่เจอบนโต๊ะทดสอบ"], ["wires", "สีสายและขั้วต่อ", "สีสายวัด ขั้วแหล่งจ่าย และสาย ATX"], ["mine", "คำของฉัน", "คำที่ได้ยินในงานจริง เพิ่มเองได้"]];
const TD_NEW = 8, TD_REV_CAP = 20, TD_GAP = [1, 1, 2, 4, 8, 16];
const deckName = d => TD_DECKS.find(x => x[0] === d)?.[1] || d;
const subject = () => (localStorage.getItem(KEY + ".subject") === "td" ? "td" : "en");
const tdSeen = () => Object.keys(S.td).filter(id => TDI[id]);
const tdNewIds = () => TDC.filter(c => !S.td[c.id]).slice(0, TD_NEW).map(c => c.id);
const tdDueIds = () => tdSeen().filter(id => S.td[id].due <= today()).sort((a, b) => S.td[a].due.localeCompare(S.td[b].due)).slice(0, TD_REV_CAP);
const tdGrade = (id, ok) => {
  const r = S.td[id] || { box: 0, n: 0, miss: 0 }, box = ok ? Math.min(5, r.box + 1) : 0;
  S.td[id] = { box, due: addDays(today(), TD_GAP[box]), n: (r.n || 0) + 1, ok, last: today(), miss: (r.miss || 0) + (ok ? 0 : 1) };
  save();
};
// what the voice should say for a card: acronyms are spelled out, Thai is left out
const tdSay = c => {
  if (c.deck === "linux") return c.b;
  const t = c.f.replace(/\([^)]*\)/g, "").replace(/[^\x00-\x7F]+/g, "").trim();
  return /^[A-Z0-9&]{2,6}$/.test(t) ? t.split("").join(" ") : t;
};
// the answer side of a Test Dev card: reading, full name, one short meaning, a picture, one example; the long notes sit behind "อ่านเพิ่ม"
const tdBackHtml = (c, lib) => {
  const lat = c.deck === "testdev" || c.deck === "units" || c.deck === "mine";
  const fig = c.p ? `<figure class="td-fig"><img src="${esc(c.p)}" alt="" loading="lazy" decoding="async">${c.pc ? `<figcaption>ภาพ: ${esc(c.pc)}</figcaption>` : ""}</figure>` : "";
  const more = [c.x && `<p>${tdText(c.x)}</p>`, c.w && `<p>เจอที่ ${esc(c.w)}</p>`, c.k && `<p>ระวัง ${tdText(c.k)}</p>`].filter(Boolean).join("");
  const head = c.n ? `<div class="td-term">${lib ? "" : `<b lang="en">${esc(c.f)}</b>`}${c.r ? `<span class="td-read">อ่านว่า ${esc(c.r)}</span>` : ""}</div><p class="td-full" lang="en">${esc(c.n)}</p>` : lib ? "" : `<div class="td-term"><b class="${lat ? "" : "td-qline"}"${lat ? ' lang="en"' : ""}>${esc(c.f)}</b></div>`;
  const tag = c.lv === 1 && !lib ? `<span class="td-start">เริ่มที่นี่</span>` : "";
  return `<div class="flip td-back2${c.p ? " has-fig" : ""}">${tag}${head}<p class="chunk-line"><b>${c.deck === "linux" ? `<code>${esc(c.b)}</code>` : esc(c.b)}</b></p>${fig}${c.e ? `<p class="td-ex">${tdText(c.e)}</p>` : ""}${more ? `<details class="td-more-info"><summary>อ่านเพิ่ม</summary>${more}</details>` : ""}</div>`;
};
const tdText = s => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>");
const subjectSwitch = () => `<div class="subject-switch"><div class="seg" role="tablist" aria-label="วิชา"><button role="tab" data-sub="en" aria-selected="${subject() === "en"}">อังกฤษ</button><button role="tab" data-sub="td" aria-selected="${subject() === "td"}">Test Dev</button></div></div>`;
const wireSubject = () => $app.querySelectorAll("[data-sub]").forEach(b => (b.onclick = () => { localStorage.setItem(KEY + ".subject", b.dataset.sub); home(); }));
// play a category: cards that are due first, then ones not seen yet, then the weakest; one round is at most 20
const tdDeckIds = deck => {
  const pool = tdPool(deck), t = today();
  const due = shuffle(pool.filter(c => S.td[c.id] && S.td[c.id].due <= t)), fresh = shuffle(pool.filter(c => !S.td[c.id]));
  const rest = shuffle(pool.filter(c => S.td[c.id] && S.td[c.id].due > t)).sort((x, y) => S.td[x.id].box - S.td[y.id].box);
  return [...due, ...fresh, ...rest].slice(0, 20).map(c => c.id);
};
const tdSession = deck => run(tdDeckIds(deck).map(id => ({ t: "tf", id })), { kind: "tdrev" });
const tdQuizSession = deck => {
  NM = {};
  const pool0 = tdPool(deck);
  const picks = shuffle(pool0.map(c => c.id)).sort((a, b) => (S.td[a] ? S.td[a].box : -1) - (S.td[b] ? S.td[b].box : -1)).slice(0, 10);
  const cards = picks.map(id => {
    const c = TDI[id], pool = TDC.filter(x => x.deck === c.deck && x.b !== c.b), nid = "n" + Object.keys(NM).length;
    const opts = shuffle([c, ...shuffle([...pool]).slice(0, 3)]);
    return (NM[nid] = { mode: "mean", cat: deckName(c.deck), mean: c.b, prompt: c.f, say: tdSay(c), ans: c.b, label: c.f, tip: c.x || "", td: id, opts: opts.map(o => ({ t: o.b, ok: o === c })) });
  });
  run(cards.map((_, i) => ({ t: "nm", id: "n" + i })), { kind: "tdquiz" });
};

let tdOpen = "";
function tdHome() {
  setTitle(""); stopMic(); screen = "home"; tdSyncMine();
  const seen = tdSeen().length, mastered = tdSeen().filter(id => S.td[id].box >= 3).length;
  const acts = id => `<div class="td-act"><button class="btn-primary small" data-play="${id}">เล่นการ์ด</button><button class="btn-line small" data-test="${id}">ทดสอบ</button><button class="btn-line small" data-lib="${id}">คลัง</button></div>`;
  const row = (id, name, about, all, cls = "") => { const got = all.filter(c => S.td[c.id]).length; return `<li class="${cls}"><div><b>${esc(name)}</b>${about ? `<small>${esc(about)}</small>` : ""}</div><span class="cnt">${got}/${all.length}</span>${acts(id)}</li>`; };
  const deckBox = ([id, name, about]) => { const all = TDC.filter(c => c.deck === id), got = all.filter(c => S.td[c.id]).length; return `<li class="td-deck"><details${tdOpen === id ? " open" : ""} data-deck="${id}"><summary><div><b>${esc(name)}</b><small>${esc(about)}</small></div><span class="cnt">${got}/${all.length}</span><span class="td-more">${TD_SUBS[id].length} หัวข้อ</span></summary><ul class="td-subs">${row(id, "ทั้งหมวด", "", all, "td-sub-all")}${TD_SUBS[id].map(([k, n]) => row(id + "/" + k, n, "", tdPool(id + "/" + k), "td-sub")).join("")}</ul></details></li>`; };
  const startRow = row("start", "เริ่มที่นี่", "คำที่ต้องรู้ก่อนวันแรก จากทุกหมวด", tdPool("start"), "td-start-row");
  const mine = TDC.filter(c => c.deck === "mine"), mineGot = mine.filter(c => S.td[c.id]).length;
  const mineRow = `<li class="td-mine-row"><div><b>คำของฉัน</b><small>${mine.length ? "คำที่ได้ยินในงานจริง เพิ่มเองได้" : "ยังไม่มีคำ กดเพิ่มคำที่ได้ยินในงาน เช่น ชื่อสถานีหรือคำย่อของทีม"}</small></div><span class="cnt">${mineGot}/${mine.length}</span><div class="td-act">${mine.length ? `<button class="btn-primary small" data-play="mine">เล่นการ์ด</button>${mine.length >= 4 ? `<button class="btn-line small" data-test="mine">ทดสอบ</button>` : ""}` : ""}<button class="${mine.length ? "btn-line" : "btn-primary"} small" id="td-add">${mine.length ? "เพิ่ม / แก้คำ" : "เพิ่มคำ"}</button></div></li>`;
  const decks = startRow + row("all", "ทุกหมวดรวมกัน", "ใบที่ถึงรอบทวนมาก่อน แล้วตามด้วยใบใหม่", TDC) + TD_DECKS.filter(d => d[0] !== "mine").map(deckBox).join("") + mineRow;
  $app.innerHTML = `${topbar(`<span class="lbl">เรียนแล้ว</span> <b>${seen}</b> / ${TDC.length} ใบ<i></i><span class="lbl">จำแน่นแล้ว <b>${mastered}</b></span>`)}
    <main class="wrap home">
      ${subjectSwitch()}
      <section class="td-decks"><h1 class="td-h">เลือกหมวดที่อยากเล่น</h1><p class="route-note">เลือกทั้งหมวด หรือกดชื่อหมวดเพื่อเลือกเล่นเป็นหัวข้อ เล่นการ์ดรอบละไม่เกิน 20 ใบ ใบที่ตอบไม่ได้จะกลับมาถามอีกรอบ</p><ul>${decks}</ul></section>
    </main>`;
  wireSubject();
  $app.querySelectorAll("details[data-deck]").forEach(d => d.addEventListener("toggle", () => { if (d.open) tdOpen = d.dataset.deck; else if (tdOpen === d.dataset.deck) tdOpen = ""; }));
  $app.querySelectorAll("[data-play]").forEach(b => (b.onclick = () => tdSession(b.dataset.play)));
  $app.querySelectorAll("[data-test]").forEach(b => (b.onclick = () => tdQuizSession(b.dataset.test)));
  $app.querySelectorAll("[data-lib]").forEach(b => (b.onclick = () => tdLibrary(b.dataset.lib)));
  document.getElementById("td-add").onclick = () => tdMinePage();
  onKey = () => {};
}

let tdDeck = "all", tdSub = "";
function tdLibrary(key) {
  tdSyncMine();
  if (key) { [tdDeck, tdSub = ""] = key.split("/"); }
  stopMic(); screen = "nm"; setTitle("คลังความรู้ Test Dev");
  $app.innerHTML = `${topbar(`<a href="#" id="quit">${ICON.back}<span>หน้าแรก</span></a>`)}
    <main class="wrap summary cf-page">
      <div class="summary-head"><div><h1>คลังความรู้ Test Dev</h1><p class="route-note">ทุกใบที่มีในวิชานี้ ${TDC.length} ใบ ค้นหาหรือเลือกหมวดได้ ใบที่เรียนแล้วจะมีป้ายกำกับ</p></div></div>
      <div class="cf-bar">
        <label class="cf-search"><span class="sr">ค้นหา</span><input id="td-q" type="search" autocomplete="off" spellcheck="false" placeholder="ค้นหา เช่น fixture, ls, โวลต์"></label>
        <div class="cf-chips" id="td-chips" role="group" aria-label="หมวด">${[["all", "ทั้งหมด"], ["start", "เริ่มที่นี่"], ...TD_DECKS.map(d => [d[0], d[1]])].map(([id, name]) => `<button type="button" class="cf-chip" data-d="${id}" aria-pressed="false">${esc(name)}<small>${id === "all" ? TDC.length : tdPool(id).length}</small></button>`).join("")}</div>
      </div>
      <div class="cf-chips td-subchips" id="td-subchips" role="group" aria-label="หัวข้อ"></div>
      <div id="td-list"></div>
    </main>`;
  const draw = () => {
    const q = document.getElementById("td-q").value.trim().toLowerCase();
    const list = TDC.filter(c => (q || (tdDeck === "start" ? c.lv === 1 : (tdDeck === "all" || c.deck === tdDeck) && (!tdSub || c.sub === tdSub))) && (!q || [c.f, c.b, c.x, c.w].some(t => (t || "").toLowerCase().includes(q))));
    $app.querySelectorAll(".cf-chip[data-d]").forEach(b => b.setAttribute("aria-pressed", String(!q && b.dataset.d === tdDeck)));
    const sc = document.getElementById("td-subchips"), subs = !q && TD_SUBS[tdDeck] ? TD_SUBS[tdDeck] : [];
    sc.hidden = !subs.length;
    sc.innerHTML = subs.length ? [["", "ทุกหัวข้อ"], ...subs].map(([k, n]) => `<button type="button" class="cf-chip" data-s="${k}" aria-pressed="${tdSub === k}">${esc(n)}<small>${TDC.filter(c => c.deck === tdDeck && (!k || c.sub === k)).length}</small></button>`).join("") : "";
    sc.querySelectorAll("[data-s]").forEach(b => (b.onclick = () => { tdSub = b.dataset.s; draw(); }));
    document.getElementById("td-list").innerHTML = list.length ? list.map(c => `<article class="td-row"><div class="td-q"><b${c.deck === "testdev" || c.deck === "units" ? ' lang="en"' : ""}>${esc(c.f)}</b>${c.lv === 1 ? `<span class="td-start">เริ่มที่นี่</span>` : ""}${S.td[c.id] ? `<span class="td-seen">เรียนแล้ว</span>` : ""}</div><div class="td-a">${tdBackHtml(c, true)}</div></article>`).join("") : `<p class="cf-none">ไม่พบใบที่ค้นหา</p>`;
  };
  document.getElementById("quit").onclick = e => { e.preventDefault(); home(); };
  document.getElementById("td-q").oninput = draw;
  $app.querySelectorAll(".cf-chip").forEach(b => (b.onclick = () => { tdDeck = b.dataset.d; tdSub = ""; draw(); }));
  onKey = e => { if (e.key === "Escape") home(); };
  draw(); window.scrollTo(0, 0);
}

// add and edit own cards: a term, what it means, and an optional example
function tdMinePage(editId = "") {
  stopMic(); screen = "nm"; setTitle("คำของฉัน");
  const list = S.tdMine || [], cur = list.find(m => m.id === editId) || { f: "", b: "", e: "" };
  $app.innerHTML = `${topbar(`<a href="#" id="quit">${ICON.back}<span>หน้าแรก</span></a>`)}
    <main class="wrap summary td-mine">
      <div class="summary-head"><div><h1>คำของฉัน</h1><p class="route-note">เพิ่มคำที่ได้ยินในงานจริง แล้วคำนั้นจะกลายเป็นการ์ดให้เล่นและทวนเหมือนใบอื่น</p></div></div>
      <form class="yt-box" id="mine-form" autocomplete="off">
        <label class="field"><span class="field-cap">คำ หรือคำย่อ</span><input class="yt-title" id="m-f" type="text" maxlength="80" required placeholder="เช่น RMA" value="${esc(cur.f)}"></label>
        <label class="field"><span class="field-cap">ความหมาย</span><input class="yt-title" id="m-b" type="text" maxlength="160" required placeholder="เช่น เครื่องที่ลูกค้าส่งกลับมาให้ตรวจ" value="${esc(cur.b)}"></label>
        <label class="field"><span class="field-cap">ตัวอย่างที่ได้ยิน (ไม่ใส่ก็ได้)</span><input class="yt-title" id="m-e" type="text" maxlength="200" placeholder="เช่น พี่บอกว่าเครื่องนี้เป็น RMA ต้องทดสอบซ้ำทั้งชุด" value="${esc(cur.e || "")}"></label>
        <div class="go-row"><button class="btn-primary" type="submit">${editId ? "บันทึกที่แก้" : "เพิ่มคำนี้"}</button>${editId ? `<button class="btn-line" type="button" id="m-cancel">ยกเลิก</button>` : ""}<span class="hint" id="m-msg"></span></div>
      </form>
      <h2 class="td-mine-h">คำที่เพิ่มไว้ · ${list.length}</h2>
      ${list.length ? `<ul class="td-mine-list">${list.slice().reverse().map(m => `<li><div><b lang="en">${esc(m.f)}</b><span>${esc(m.b)}</span>${m.e ? `<small>${esc(m.e)}</small>` : ""}</div><div class="td-act"><button class="btn-line small" data-edit="${m.id}">แก้</button><button class="btn-line small" data-del="${m.id}">ลบ</button></div></li>`).join("")}</ul>` : `<p class="cf-none">ยังไม่มีคำ ลองเพิ่มคำแรกจากด้านบน</p>`}
    </main>`;
  document.getElementById("quit").onclick = e => { e.preventDefault(); home(); };
  document.getElementById("mine-form").onsubmit = e => {
    e.preventDefault();
    const f = document.getElementById("m-f").value.trim(), b = document.getElementById("m-b").value.trim(), ex = document.getElementById("m-e").value.trim();
    if (!f || !b) { document.getElementById("m-msg").textContent = "ใส่ทั้งคำและความหมายก่อน"; return; }
    if (!editId && list.some(m => m.f.toLowerCase() === f.toLowerCase())) { document.getElementById("m-msg").textContent = "มีคำนี้อยู่แล้ว กดแก้ที่รายการด้านล่างได้"; return; }
    const card = { id: editId || "my-" + Date.now().toString(36), f, b, ...(ex ? { e: ex } : {}) };
    S.tdMine = editId ? list.map(m => (m.id === editId ? card : m)) : [...list, card];
    save(); tdSyncMine(); tdMinePage();
  };
  const cancel = document.getElementById("m-cancel"); if (cancel) cancel.onclick = () => tdMinePage();
  $app.querySelectorAll("[data-edit]").forEach(b => (b.onclick = () => { tdMinePage(b.dataset.edit); window.scrollTo(0, 0); }));
  $app.querySelectorAll("[data-del]").forEach(b => (b.onclick = () => {
    const m = list.find(x => x.id === b.dataset.del);
    if (!m || !confirm(`ลบคำว่า "${m.f}" ใช่ไหม`)) return;
    S.tdMine = list.filter(x => x.id !== m.id); delete S.td[m.id]; save(); tdSyncMine(); tdMinePage();
  }));
  onKey = e => { if (e.key === "Escape" && !e.target.closest("input")) home(); };
  window.scrollTo(0, 0);
}

const ytSession = () => run(pickYt().map(id => ({ t: "yf", id })), { kind: "yflash" });

function ytPage(tab = Object.keys(S.yt).length ? "lib" : "add") {
  stopMic(); screen = "yt"; setTitle("จาก YouTube");
  const total = Object.keys(S.yt).length;
  const shell = body => {
    $app.innerHTML = `${topbar(`<a href="#" id="quit">${ICON.back}<span>หน้าแรก</span></a>`)}
      <main class="wrap summary yt-page">
        <div class="summary-head"><div><h1>จาก YouTube</h1><p class="route-note">เปิดคำบรรยายของคลิป เลือกประโยคและคำที่อยากจำ แล้วได้เป็นแฟลชการ์ดชุดของคุณเอง</p></div>
          <div class="seg" role="tablist"><button role="tab" data-t="add" aria-selected="${tab === "add"}">เพิ่มจากคลิป</button><button role="tab" data-t="lib" aria-selected="${tab === "lib"}">คลังของฉัน · ${total}</button></div></div>
        ${body}
      </main>`;
    document.getElementById("quit").onclick = e => { e.preventDefault(); home(); };
    $app.querySelectorAll("[data-t]").forEach(b => (b.onclick = () => ytPage(b.dataset.t)));
    onKey = e => { if (e.key === "Escape") home(); };
  };
  if (tab === "lib") return ytLibrary(shell);

  // 1. paste
  shell(`<section class="yt-box">
      <ol class="yt-how"><li>เปิดคลิปใน YouTube บนคอม กดคำว่า <b>…เพิ่มเติม</b> ใต้ชื่อคลิป แล้วกด <b>แสดงข้อความถอดเสียง</b></li><li>ลากคลุมข้อความทั้งหมดในแผงนั้น แล้วคัดลอก (Cmd/Ctrl + C)</li><li>วางที่ช่องด้านล่าง ตัวเลขเวลาจะถูกตัดออกให้เอง</li></ol>
      <label class="field"><span class="field-cap">ชื่อคลิป (ไม่ใส่ก็ได้)</span><input class="yt-title" id="yt-title" type="text" autocomplete="off" placeholder="เช่น Daily stand-up example"></label>
      <label class="field"><span class="field-cap">ข้อความถอดเสียง</span><textarea class="yt-paste" id="yt-paste" rows="9" lang="en" spellcheck="false" placeholder="วางตรงนี้"></textarea></label>
      <div class="go-row"><button class="btn-primary" id="yt-go">แยกเป็นประโยค</button><span class="hint" id="yt-msg"></span></div></section>`);
  document.getElementById("yt-go").onclick = () => {
    const sents = parseTranscript(document.getElementById("yt-paste").value);
    if (sents.length < 2) { document.getElementById("yt-msg").textContent = "ยังไม่เจอประโยคภาษาอังกฤษ ลองวางข้อความถอดเสียงอีกครั้ง"; return; }
    ytPick(sents, document.getElementById("yt-title").value.trim());
  };
}

// 2. pick sentences (checkbox) and words (tap a word)
function ytPick(sents, title) {
  const selS = new Set(), selW = new Map(); // sentence index; "i:word" -> {i, w}
  const draw = () => {
    $app.innerHTML = `${topbar(`<a href="#" id="quit">${ICON.back}<span>ย้อนกลับ</span></a>`)}
      <main class="wrap summary yt-page">
        <div class="summary-head"><div><h1>เลือกที่อยากจำ</h1><p class="route-note">ติ๊กหน้าประโยคที่อยากได้ทั้งประโยค หรือแตะที่คำเพื่อเก็บเป็นการ์ดคำ · ${sents.length} ประโยค</p></div>
          <div class="go-row"><span class="count" id="yt-count"></span><button class="btn-primary" id="yt-next" disabled>ต่อไป แปลเป็นไทย</button></div></div>
        <ol class="yt-list">${sents.map((t, i) => `<li class="yt-row" data-i="${i}">
            <label class="yt-pick"><input type="checkbox" data-s="${i}"><span class="sr">เลือกประโยคนี้</span></label>
            <p lang="en">${t.split(" ").map(w => { const c = w.replace(/^[^A-Za-z']+|[^A-Za-z']+$/g, ""); return c.length > 1 ? `<button type="button" class="yt-w" data-i="${i}" data-w="${esc(c)}">${esc(w)}</button>` : esc(w); }).join(" ")}</p>
            <button type="button" class="btn-icon small" data-say="${esc(t)}" aria-label="ฟังประโยคนี้">${ICON.play}</button></li>`).join("")}</ol>
      </main>`;
    document.getElementById("quit").onclick = e => { e.preventDefault(); ytPage("add"); };
    $app.querySelectorAll("[data-say]").forEach(b => (b.onclick = () => say(b.dataset.say)));
    $app.querySelectorAll("[data-s]").forEach(b => (b.onchange = () => { b.checked ? selS.add(+b.dataset.s) : selS.delete(+b.dataset.s); b.closest(".yt-row").classList.toggle("on", b.checked); count(); }));
    $app.querySelectorAll(".yt-w").forEach(b => (b.onclick = () => { const k = b.dataset.i + ":" + b.dataset.w.toLowerCase(); selW.has(k) ? selW.delete(k) : selW.set(k, { i: +b.dataset.i, w: b.dataset.w }); b.classList.toggle("on", selW.has(k)); count(); }));
    document.getElementById("yt-next").onclick = () => ytReview(sents, title, [...selS].sort((a, b) => a - b), [...selW.values()]);
    onKey = e => { if (e.key === "Escape") ytPage("add"); };
    count();
  };
  const count = () => {
    document.getElementById("yt-count").textContent = `เลือก ${selS.size} ประโยค · ${selW.size} คำ`;
    document.getElementById("yt-next").disabled = !(selS.size + selW.size);
  };
  draw();
}

// 3. translate what was picked, let the learner fix the Thai, then keep it
async function ytReview(sents, title, sIdx, words) {
  const rows = [...sIdx.map(i => ({ kind: "s", en: sents[i] })), ...words.map(x => ({ kind: "w", en: x.w, ctx: sents[x.i] }))];
  const have = new Set(Object.values(S.yt).map(c => c.kind + c.en.toLowerCase()));
  $app.innerHTML = `${topbar(`<a href="#" id="quit">${ICON.back}<span>ย้อนกลับ</span></a>`)}
    <main class="wrap summary yt-page">
      <div class="summary-head"><div><h1>ตรวจคำแปล</h1><p class="route-note" id="yt-prog">กำลังแปลเป็นไทย…</p></div><div class="go-row"><button class="btn-primary" id="yt-save">เก็บ ${rows.length} ใบ</button></div></div>
      <ol class="yt-list">${rows.map((r, i) => `<li class="yt-row rev"><div><p lang="en"><b>${esc(r.en)}</b>${r.kind === "w" ? ` <span class="yt-tag">คำ</span>` : ""}</p>${r.ctx ? `<p class="yt-ctx" lang="en">${esc(r.ctx)}</p>` : ""}
        <label class="field"><span class="sr">ความหมายภาษาไทย</span><input class="yt-th" data-r="${i}" type="text" autocomplete="off" placeholder="กำลังแปล…"></label></div></li>`).join("")}</ol>
    </main>`;
  document.getElementById("quit").onclick = e => { e.preventDefault(); ytPick(sents, title); };
  onKey = () => {};
  const inputs = [...$app.querySelectorAll(".yt-th")], prog = document.getElementById("yt-prog");
  let failed = 0, alive = true;
  document.getElementById("quit").addEventListener("click", () => (alive = false));
  for (let i = 0; i < rows.length && alive; i++) {
    const t = await translateTh(rows[i].en);
    if (!alive) return;
    if (!t) failed++;
    inputs[i].value = t; inputs[i].placeholder = "พิมพ์ความหมายเอง";
    prog.textContent = `แปลแล้ว ${i + 1} / ${rows.length}`;
  }
  prog.textContent = failed ? `แปลไม่ได้ ${failed} ใบ (บริการแปลฟรีมีโควตาต่อวัน) พิมพ์ความหมายเองได้เลย แก้คำแปลทุกใบได้` : "แก้คำแปลที่ไม่ตรงใจได้เลย แล้วกดเก็บ";
  document.getElementById("yt-save").onclick = () => {
    let added = 0;
    rows.forEach((r, i) => {
      if (have.has(r.kind + r.en.toLowerCase())) return;
      S.yt["y" + Date.now().toString(36) + i] = { kind: r.kind, en: r.en, th: inputs[i].value.trim(), ctx: r.ctx || "", title, added: today(), n: 0 };
      added++;
    });
    save(); ytPage("lib");
  };
}

function ytLibrary(shell) {
  const ids = Object.keys(S.yt).sort((a, b) => (S.yt[b].added || "").localeCompare(S.yt[a].added || "") || b.localeCompare(a));
  shell(ids.length ? `<div class="go-row yt-go"><button class="btn-primary" id="yt-study">เรียนแฟลชการ์ด ${Math.min(15, ids.length)} ใบ</button><span class="count">${ids.length} ใบในคลัง</span></div>
    <ol class="yt-list">${ids.map(id => { const c = S.yt[id]; return `<li class="yt-row rev" data-id="${id}"><div>
        <p lang="en"><b>${esc(c.en)}</b>${c.kind === "w" ? ` <span class="yt-tag">คำ</span>` : ""}</p>${c.ctx ? `<p class="yt-ctx" lang="en">${esc(c.ctx)}</p>` : ""}
        <label class="field"><span class="sr">ความหมายภาษาไทย</span><input class="yt-th" data-id="${id}" type="text" value="${esc(c.th || "")}" autocomplete="off" placeholder="พิมพ์ความหมาย"></label>
        ${c.title ? `<p class="yt-src">${esc(c.title)}</p>` : ""}</div>
        <div class="yt-acts"><button type="button" class="btn-icon small" data-say="${esc(c.ctx || c.en)}" aria-label="ฟัง">${ICON.play}</button><button type="button" class="btn-icon small yt-del" data-del="${id}" aria-label="ลบการ์ดนี้ ${esc(c.en)}">${ICON.trash}</button></div></li>`; }).join("")}</ol>`
    : `<section class="yt-box"><p class="route-note">ยังไม่มีการ์ดจาก YouTube เริ่มจากแท็บ "เพิ่มจากคลิป"</p></section>`);
  $app.querySelectorAll("[data-say]").forEach(b => (b.onclick = () => say(b.dataset.say)));
  $app.querySelectorAll(".yt-th").forEach(i => (i.onchange = () => { if (S.yt[i.dataset.id]) { S.yt[i.dataset.id].th = i.value.trim(); save(); } }));
  $app.querySelectorAll("[data-del]").forEach(b => (b.onclick = () => { delete S.yt[b.dataset.del]; save(); b.closest(".yt-row").remove(); }));
  const st = document.getElementById("yt-study"); if (st) st.onclick = ytSession;
}

// the learner's own introduction, line by line (their words where they wrote them, the model line otherwise)
const introLines = () => openIntro().map(c => S.intro[c.id] || c.en);
function introScript() {
  const lines = introLines(), words = lines.join(" ").split(/\s+/).length;
  return `<section class="intro-script"><div class="intro-head"><h2>บทแนะนำตัวของคุณ</h2><span>${lines.length} ประโยค · พูดประมาณ ${Math.max(10, Math.round(words / 2.2))} วินาที</span></div>
    <ol lang="en">${openIntro().map(c => `<li${S.intro[c.id] ? "" : ' class="sample"'}>${esc(S.intro[c.id] || c.en)}</li>`).join("")}</ol>
    <div class="intro-actions"><button class="btn-line" id="speak-all">ฟังทั้งบท</button><button class="btn-line" id="copy-all">คัดลอกบท</button></div></section>`;
}

// ---------- end of a session: the stub list ----------
function done(info, results, marks, steps) {
  stopMic(); screen = "done"; setTitle("เสร็จแล้ว");
  const n = Object.keys(results).length, right = Object.values(results).filter(Boolean).length;
  const ids = Object.keys(results).sort((a, b) => (results[a] === false ? 0 : 1) - (results[b] === false ? 0 : 1));
  const c = S.checks.at(-1);
  const wk = info.week && weekOf(info.week)[2];
  const head = { tdnew: "เรียนคำใหม่เสร็จแล้ว", tdrev: "เล่นการ์ดเสร็จแล้ว", tdquiz: "ทดสอบเสร็จแล้ว", nums: "ฝึกตัวเลขและเดือนเสร็จแล้ว", yflash: "การ์ดจาก YouTube เสร็จแล้ว", intro: "บทแนะนำตัวของคุณ", qa: "ฝึกถามตอบเสร็จแล้ว", qflash: "การ์ดถามตอบเสร็จแล้ว", wtest: `สอบ${wk}`, chain: "ขั้น 4 ต่อประโยค เสร็จแล้ว", speak: "ขั้น 2 พูด เสร็จแล้ว", write: "ขั้น 3 พิมพ์ เสร็จแล้ว", drill: "ฝึกใบที่พลาดบ่อยเสร็จแล้ว", flash: wk ? `ทวนแฟลชการ์ด${wk}เสร็จแล้ว` : "ทบทวนแฟลชการ์ดเสร็จแล้ว", quiz: info.scope === "recent" ? "แบบทดสอบบทล่าสุด" : "แบบทดสอบสุ่ม", check: `วัดผลสัปดาห์ที่ ${S.checks.length}` }[info.kind];
  const sub = info.kind.startsWith("td") ? (info.kind === "tdquiz" ? "ข้อที่ผิดจะกลับมาทบทวนพรุ่งนี้ ลองอ่านเฉลยอีกรอบให้ติดหัว" : "ใบที่ยังจำไม่ได้จะกลับมาพรุ่งนี้ ใบที่ตอบได้จะห่างออกไปเรื่อยๆ") : info.kind === "nums" ? "ข้อที่พลาด ฟังซ้ำแล้วพูดตามช้าๆ teen เน้นท้าย ty เน้นหน้า" : info.kind === "yflash" ? "ใบที่ยังจำไม่ได้จะขึ้นก่อนในรอบหน้า ลองพูดประโยคตามเสียงให้ติดปาก" : info.kind === "intro" ? "ฟังทั้งบท แล้วพูดตามจนติดปาก วันแรกจะได้พูดได้ทันทีไม่ต้องคิด" : info.kind === "qflash" ? "ข้อที่ยังตอบไม่ได้ ฟังคำตอบแล้วพูดตามอีกรอบ จากนั้นลองฝึกถามตอบแบบจับเวลา" : info.kind === "qa" ? "พูดคำตอบที่ชอบออกเสียงซ้ำ ให้ติดปากจนตอบได้ทันทีไม่ต้องคิด" : info.kind === "wtest" ? (n && right === n ? "ถูกหมดทุกข้อ สัปดาห์นี้แน่นแล้ว" : `ได้ ${pct(right, n)}% ใบที่ผิดเข้าไปอยู่ในแฟลชการ์ดที่พลาดแล้ว เปิดทวนได้เลย`) : info.kind === "chain" ? "พูดเฉลยออกเสียงตามอีกรอบ พรุ่งนี้จะมีเรื่องใหม่ให้ต่อ" : info.kind === "flash" ? "ใบที่ยังจำไม่ได้ อ่านออกเสียงอีกรอบ แล้วจะกลับมาในขั้นพูดและพิมพ์ตามรอบ" : info.kind === "quiz" ? (n && right === n ? "ถูกหมด จำได้แน่นแล้ว" : "ข้อที่ผิดจะกลับมาให้พิมพ์พรุ่งนี้ เปิดแฟลชการ์ดดูอีกรอบได้เลย") : info.kind === "drill" ? "ใบที่ยังพลาดจะกลับมาในรอบทวนเร็วขึ้น" : info.kind === "speak" ? "ต่อไป ขั้น 3 พิมพ์ชุดเดียวกัน" : info.kind === "write" ? "อ่านออกเสียงใบที่ผิดอีกรอบ แล้วไปลองต่อประโยค" : "พูดทัน = พูดถูกภายใน 10 วินาที";
  const missN = Object.values(results).filter(r => !r).length;
  const missCards = [...new Set(Object.keys(results).filter(k => results[k] === false).flatMap(k => {
    const [t, id] = k.split(":");
    return t === "qa" || t === "qf" ? QAI[id].a.flatMap(a => a.use).map(u => CHUNK_ID[u.toLowerCase()]).filter(x => S.cards[x]) : t === "chain" ? CHAIN[id].use.map(u => CHUNK_ID[u.toLowerCase()]) : [id]; // a missed chain: flash the chunks it needs
  }))];
  const figs = info.kind === "check"
    ? `<div><dt>พูดทัน</dt><dd class="carbon">${c.speak}<small>%</small></dd></div><div><dt>เขียนถูก</dt><dd class="carbon">${c.write}<small>%</small></dd></div>`
    : `<div><dt>${info.kind === "qflash" || info.kind === "yflash" || info.kind === "tdnew" || info.kind === "tdrev" ? "ตอบได้" : info.kind === "flash" ? "จำได้" : info.kind === "quiz" || info.kind === "wtest" ? "ถูก" : "ถูกครั้งแรก"}</dt><dd class="carbon">${right}<small>/${n}</small></dd></div><div><dt>${info.kind === "flash" || info.kind === "qflash" || info.kind === "yflash" || info.kind === "tdnew" || info.kind === "tdrev" ? "ยังไม่ได้" : "ผิด"}</dt><dd class="carbon">${missN}</dd></div>`;
  const mins = Math.max(1, Math.round(runSec / 60)), dayMin = Math.round((S.time[today()] || 0) / 60);
  $app.innerHTML = `${topbar(stats())}
    <main class="wrap summary">
      <div class="summary-head">
        <div><h1>${head}</h1><p class="route-note">${sub}</p><p class="flight-note">วันนี้บินไปแล้ว ${hm(dayMin * 60)}</p>${justEarned.length ? `<p class="new-badges">ตราใหม่ในพาสปอร์ต: ${justEarned.map(id => `<b>${esc(BADGES.find(b => b.id === id).name)}</b>`).join(" ")}</p>` : ""}${n ? `<div class="stamp boarded stamp-${right === n ? "ok" : "short"}"><b>${right === n ? "เต็มร้อย" : "ครบแล้ว"}</b><span>${right === n ? "PERFECT" : "BOARDED"}</span></div>` : ""}</div>
        <dl class="figures compact">${figs}<div><dt>เวลา</dt><dd class="carbon">${mins}<small> นาที</small></dd></div></dl>
      </div>
      ${info.kind === "intro" ? introScript() : ""}
      <table class="stubs">
        <thead><tr><th>chunk</th><th>ความหมาย</th><th>ประโยค</th><th>ผล</th><th></th></tr></thead>
        <tbody>${ids.map(key => { const id = key.split(":")[1], ch = CHAIN[id], it = key.startsWith("tf:") ? { chunk: TDI[id].f, mean: TDI[id].b, en: tdSay(TDI[id]), th: TDI[id].x || "" } : key.startsWith("nm:") ? { chunk: NM[id].label, mean: NM[id].mean || NM[id].cat, en: NM[id].say, th: "" } : key.startsWith("yf:") ? { chunk: S.yt[id].en, mean: S.yt[id].th, en: S.yt[id].ctx || S.yt[id].en, th: S.yt[id].title || "" } : key.startsWith("qa:") || key.startsWith("qf:") ? { chunk: QAI[id].q, mean: QAI[id].qth, en: QAI[id].a[0].en, th: QAI[id].a[1].en } : key.startsWith("chain:") ? { chunk: ch.use.join(" + "), mean: ch.kind === "intro" ? "แนะนำตัว" : ch.kind === "meet" ? "ประชุม" : "คุยทั่วไป", en: ch.en, th: ch.th } : ITEMS[id]; const m = marks[key] || (results[key] === false ? "no" : "ok"); return `
          <tr class="${results[key] === false ? "miss" : ""}">
            <td class="c"><span lang="en">${esc(it.chunk)}${it.short ? ` <small class="short">(${esc(it.short)})</small>` : ""}</span><small class="m-mean">${esc(it.mean || "")}</small></td>
            <td>${esc(it.mean || "")}</td>
            <td><span lang="en">${esc(it.en)}</span><small>${esc(it.th)}</small></td>
            <td><span class="mini mini-${m}">${{ ok: "ถูก", late: "ช้า", short: "เกือบ", no: "ผิด" }[m]}</span>${["check", "drill", "wtest"].includes(info.kind) ? `<small>${key.startsWith("speak") ? "พูด" : key.startsWith("chain") ? "ต่อประโยค" : "พิมพ์"}</small>` : ""}</td>
            <td><button class="btn-icon small" data-say="${esc(it.en)}" aria-label="ฟัง">${ICON.play}</button></td>
          </tr>`; }).join("")}</tbody>
      </table>
      <div class="go-row"><button class="btn-primary" id="back">กลับหน้าแรก</button><span class="hint-key"><kbd>Enter</kbd></span>${missN && info.kind !== "flash" && info.kind !== "yflash" && info.kind !== "nums" && !info.kind.startsWith("td") ? `<button class="btn-line" id="reflash">เปิดแฟลชการ์ดใบที่ผิด ${missCards.length} ใบ</button>` : ""}</div>
    </main>`;
  $app.querySelectorAll("[data-say]").forEach(b => (b.onclick = () => say(b.dataset.say)));
  const sp = document.getElementById("speak-all"); if (sp) sp.onclick = () => say(introLines().join(" "));
  const cp = document.getElementById("copy-all"); if (cp) cp.onclick = () => navigator.clipboard?.writeText(introLines().join("\n")).then(() => (cp.textContent = "คัดลอกแล้ว"));
  if (n && right === n && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const box = document.createElement("div"); box.className = "confetti"; box.setAttribute("aria-hidden", "true");
    box.innerHTML = Array.from({ length: 36 }, (_, i) => `<i style="--x:${Math.round(Math.random() * 100)}vw;--d:${(Math.random() * .7).toFixed(2)}s;--r:${Math.round(Math.random() * 360)}deg;--c:${i % 3}"></i>`).join("");
    document.body.appendChild(box); setTimeout(() => box.remove(), 3200);
  }
  // daily order: speak -> write -> chain -> home
  const chainNext = (info.kind === "speak" || info.kind === "write") && !logToday().chain && openChains().length;
  const sk = skipSet(), back = info.kind === "speak" && dueIds("w").length && !sk.has(3) ? writeSession : chainNext && !sk.has(4) ? chainSession : home;
  document.getElementById("back").textContent = back === writeSession ? "ไปขั้น 3 พิมพ์" : back === chainSession ? "ไปขั้น 4 ต่อประโยค" : "กลับหน้าแรก";
  document.getElementById("back").onclick = back;
  const rf = document.getElementById("reflash");
  if (rf) rf.onclick = () => flashSession(missCards);
  window.scrollTo(0, 0);
  onKey = e => { if (e.key === "Enter") back(); };
}

let onKey = () => {};
document.addEventListener("keydown", e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (document.querySelector("dialog[open]")) return; // the dialog has its own buttons
  if ((e.key === "Enter" || e.key === " ") && e.target.closest && e.target.closest("button, a")) return; // the button's own click handles it
  onKey(e);
});

if (!LESSONS.length) $app.innerHTML = `<main class="wrap"><h1>ไม่พบเนื้อหา</h1><p class="route-note">ไฟล์ใน data/ หายไป</p></main>`;
else {
  home();
  // pick up what the other device did: on open, and whenever this tab comes back to the front
  const refresh = () => pull().then(changed => {
    if (changed && screen === "home") home(); else if (changed && screen === "book") bookPage(); else syncLabel();
  });
  refresh();
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && screen !== "run") refresh(); });
}
