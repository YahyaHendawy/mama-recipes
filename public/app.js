{
const $ = i => document.getElementById(i);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const frac = (a, b) => `<span class="f"><i>${ar(a)}</i><i>${ar(b)}</i></span>`;
const fmt = s => esc(s).replace(/([٠-٩]+)\[(\d)\/(\d+)\]/g, (_, n, a, b) => `<span class="mix">${n}${frac(a, b)}</span>`).replace(/\[(\d)\/(\d+)\]/g, (_, a, b) => frac(a, b)).replace(/~~(.+?)~~/g, '<s>$1</s>').replace(/\{(.+?)\}/g, '<mark>$1</mark>');
const ICONS = {
cakes:'<path d="M8 50h48v6H8z" fill="#ffc933"/><path d="M12 28h40v22H12z" fill="#7a3a20"/><path d="M12 36h40v5H12z" fill="#fff3c9"/><path d="M10 28q0-8 8-8h28q8 0 8 8v5q-4 5-8 0-4 6-9 0-5 7-10 0-5 6-9 0-4 5-8 0z" fill="#ffb3c8"/><circle cx="32" cy="14" r="6" fill="#e8265c"/><path d="M33 9q1-5 6-6" stroke="#4d8a2c" stroke-width="2.500" fill="none"/>',
sweets:'<path d="M8 32h48l-7 20q-1 3-4 3H19q-3 0-4-3z" fill="#e0a04a"/><path d="M18 34l4 20M32 34v20M46 34l-4 20" stroke="#b9772a" stroke-width="2.500"/><path d="M6 31q0-5 5-5h42q5 0 5 5t-5 5H11q-5 0-5-5z" fill="#f2bd6b"/><path d="M13 26q3-12 19-12t19 12z" fill="#6b2f1a"/><circle cx="24" cy="18" r="5" fill="#e8265c"/><circle cx="38" cy="16" r="5" fill="#e8265c"/>',
pastries:'<circle cx="32" cy="33" r="24" fill="#e0a04a"/><circle cx="32" cy="33" r="20" fill="#f6cf8b"/><path d="M32 33q4-3 5 2t-6 6-10-7 9-12 16 9-9 18" fill="none" stroke="#8a4a1c" stroke-width="4" stroke-linecap="round"/>',
cooking:'<path d="M10 28h44v20q0 8-8 8H18q-8 0-8-8z" fill="#d8452e"/><path d="M42 28h12v20q0 8-8 8h-4z" fill="#ad3220"/><path d="M3 32h8v8H7q-4 0-4-4zM53 32h8v4q0 4-4 4h-4z" fill="#7c2315"/><path d="M8 22h48v7H8z" fill="#f2efe9"/><path d="M14 22q2-10 18-10t18 10z" fill="#d9d3c8"/><circle cx="32" cy="10" r="4" fill="#7c2315"/>',
soup:'<path d="M22 20q-4-5 0-9t0-8M33 20q-4-5 0-9t0-8M44 20q-4-5 0-9t0-8" stroke="#b9a79c" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M6 32h52q0 24-20 24H26Q6 56 6 32z" fill="#2f7fb8"/><path d="M44 32h14q0 24-20 24h-4q10-6 10-24z" fill="#236492"/><ellipse cx="32" cy="32" rx="26" ry="7" fill="#f5f1ea"/><ellipse cx="32" cy="32" rx="21" ry="4.600" fill="#f08a24"/><circle cx="25" cy="32" r="2" fill="#3f8a34"/><circle cx="38" cy="31" r="2" fill="#3f8a34"/>'};
const pic = c => `<svg class="pic" viewBox="0 0 64 64" aria-hidden="true">${ICONS[c] || ''}</svg>`;
const ico = (d, c = '') => `<svg class="${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const HEART = ico('M12 20.5C5 15.5 3 12 3 8.700 3 6 5 4 7.500 4 9.400 4 11 5 12 6.700 13 5 14.600 4 16.500 4 19 4 21 6 21 8.700 21 12 19 15.500 12 20.500z', 'h');
const CART = ico('M3 4h3l2.500 11h9.500l2.500-8H7M9.500 19.500v.1M17 19.500v.1'),
  POT = ico('M4 10h16v7q0 3-3 3H7q-3 0-3-3zM2 10h20M9 6V3M15 6V3'), CAM = ico('M3 8h4l2-3h6l2 3h4v11H3zM12 16.500a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7z'), X = ico('M6 6l12 12M18 6L6 18'), CLOCK = ico('M12 21a8.500 8.500 0 1 0 0-17 8.500 8.500 0 0 0 0 17zM12 8v5l3 2M9 1.500h6');
const SCALE = ico('M12 4v16M7 20h10M4 7h16M6.500 7l-3.500 7h7zM17.500 7l-3.500 7h7z');
const SHARE = ico('M12 15V3M8 7l4-4 4 4M5 12v8h14v-8'), LIST = ico('M4 6h16M4 12h16M4 18h10'), HELP = ico('M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.500 9.500a2.500 2.500 0 1 1 3.500 2.300q-1 .5-1 1.700M12 16.800v.1');
const BACK = `<button class="back" data-do="back">${ico('M9 5l7 7-7 7')}رجوع</button>`;
const empty = (p, text) => `<div class="empty">${p}<p>${text}</p></div>`;
const count = n => n === 0 ? 'قريباً' : n === 1 ? 'وصفة واحدة' : n === 2 ? 'وصفتان' : ar(n) + (n < 11 ? ' وصفات' : ' وصفة');
const catName = id => (CATEGORIES.find(c => c.id === id) || { name: '' }).name;

// ---------- الوصفات: وصفات الدفتر + ما أضيف أو عُدّل ----------
let over = load('mama-data', {}), pend = load('mama-pend', []), pendPics = load('mama-pend-pics', []);
let BOOK = [], idx = [], cloud = 'phone';
function rebuild() {
  const base = RECIPES.map(r => over[r.id] || r), extra = Object.values(over).filter(r => !RECIPES.some(b => b.id === r.id)).sort((a, b) => a.at - b.at);
  BOOK = [...base, ...extra].filter(r => !r.del);
  idx = BOOK.map(r => { const t = norm([r.title, r.sub || '', r.keys || ''].join(' ')), b = norm(r.parts.flatMap(p => [p.h || '', ...p.x]).join(' ')); return { r, t: t + ' ' + same(t), b: b + ' ' + same(b) }; });
}
const total = n => n === 0 ? 'لا توجد وصفات' : count(n);
const byId = id => BOOK.find(r => r.id === id);
const strip = r => { const { prev, ...x } = r; return x; };
function store(r) {
  const old = over[r.id] || RECIPES.find(b => b.id === r.id);
  const rec = { ...strip(r), at: Math.max(Date.now(), ((old && old.at) || 0) + 1) };
  if (old) rec.prev = strip(old);
  over[r.id] = rec; if (!pend.includes(r.id)) pend.push(r.id);
  const ok = save('mama-data', over); save('mama-pend', pend); rebuild(); sync();
  return ok;
}

// ---------- الحفظ على الخادم حتى تظهر الوصفات على كل الهواتف ----------
let syncing = false, again = false;
async function sync() {
  if (syncing) { again = true; return; }
  syncing = true;
  try {
    const res = await fetch('api/data', { cache: 'no-store' });
    if (res.status === 401) { if (cloud !== 'login') toast('انتهى تسجيل الدخول. ما كتبتِه محفوظ هنا.', 'دخول', () => location.href = '/login'); cloud = 'login'; return; }
    const d = await res.json();
    if (!d.store) { cloud = 'phone'; return; }
    for (const id of [...pendPics]) {
      const b = await photoBlob(id);
      if (b) { const r = await fetch('api/photo?id=' + id, { method: 'POST', body: b, headers: { 'content-type': 'image/jpeg' } }); if (!r.ok) throw 0; }
      pendPics = pendPics.filter(x => x !== id); save('mama-pend-pics', pendPics);
    }
    let changed = false;
    for (const id of [...pend]) {
      const mine = over[id], r = await fetch('api/data', { method: 'POST', body: JSON.stringify(strip(mine)), headers: { 'content-type': 'application/json' } });
      if (!r.ok) throw 0;
      const { recipe } = await r.json(); d.recipes[id] = recipe;
      if (over[id].at === mine.at) pend = pend.filter(x => x !== id);
      save('mama-pend', pend);
    }
    for (const [id, r] of Object.entries(d.recipes)) if (!pend.includes(id) && (!over[id] || over[id].at !== r.at)) { over[id] = r; changed = true; }
    cloud = 'all';
    if (changed) { save('mama-data', over); rebuild(); if (!draft && !/^#k-/.test(location.hash) && !document.activeElement.matches('input,textarea')) route(true); }
  } catch { cloud = 'wait'; }
  finally { syncing = false; if ($('cloud')) $('cloud').textContent = cloudText(); if (again) { again = false; sync(); } }
}
const cloudText = () => ({ all: 'كل الوصفات محفوظة وتظهر على كل الهواتف.', phone: 'الوصفات الجديدة محفوظة على هذا الهاتف فقط.', wait: pend.length ? 'لا يوجد اتصال. التعديلات محفوظة هنا، وسنرسلها عندما يعود الإنترنت.' : 'لا يوجد اتصال الآن.', login: 'انتهى تسجيل الدخول. اكتبي كلمة السر من جديد.' }[cloud]);

// ---------- الصور ----------
const mem = {}, photoURL = id => id.startsWith('u-') ? mem[id] ? mem[id].url : 'api/photo?id=' + id : `pages/${id}.jpg`;
async function photoBlob(id) {
  if (mem[id]) return mem[id].blob;
  try { const m = await caches.match('/api/photo?id=' + id); return m ? await m.blob() : null; } catch { return null; }
}
async function shrink(file) {
  const url = URL.createObjectURL(file), img = new Image(); img.src = url;
  try { await img.decode(); } finally { setTimeout(() => URL.revokeObjectURL(url), 2000); }
  const k = Math.min(1, 1700 / Math.max(img.naturalWidth, img.naturalHeight)), c = document.createElement('canvas');
  c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  return new Promise((ok, no) => c.toBlob(b => b ? ok(b) : no(), 'image/jpeg', .82));
}
async function addPhotos(files) {
  const d = draft; let bad = 0;
  for (const f of files) {
    try {
      const blob = await shrink(f), id = 'u-' + uid(); mem[id] = { blob, url: URL.createObjectURL(blob) };
      try { await (await caches.open('mama-photos')).put('/api/photo?id=' + id, new Response(blob, { headers: { 'content-type': 'image/jpeg' } })); } catch {}
      d.pages.push(id);
    } catch { bad++; }
  }
  if (draft !== d) return;
  keepDraft(); drawEditor(); if (bad) toast('لم نستطع فتح الصورة. جرّبي صورة أخرى.');
}
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);

// ---------- رسائل ومؤقت ----------
let toastTimer, undo, toastAt = 0;
function toast(text, label, fn) {
  clearTimeout(toastTimer); undo = fn; toastAt = Date.now();
  $('toast').innerHTML = `<div><span>${esc(text)}</span>${fn ? `<button data-do="undo">${label}</button>` : ''}</div>`;
  toastTimer = setTimeout(() => $('toast').innerHTML = '', fn ? 9000 : 4500);
}
let timers = load('mama-timers', []), sound;
function beep() { if (!sound) return; for (const t of [0, .3, .6]) { const o = sound.createOscillator(), g = sound.createGain(); o.frequency.value = 880; g.gain.value = .25; o.connect(g).connect(sound.destination); o.start(sound.currentTime + t); o.stop(sound.currentTime + t + .18); } }
function tick() {
  const el = $('timer'); el.hidden = !timers.length;
  if (el.children.length !== timers.length) el.innerHTML = timers.map((_, i) => `<div><span></span><b></b><button data-do="stop" data-v="${i}">إيقاف</button></div>`).join('');
  let ring = false; const z = n => ar(String(n).padStart(2, '0'));
  timers.forEach((t, i) => {
    const s = Math.ceil((t.end - Date.now()) / 1000), done = s <= 0, h = Math.floor(s / 3600), row = el.children[i];
    if (done && s % 3 === 0) ring = true;
    row.className = done ? 'done' : ''; row.children[0].textContent = t.label; row.children[1].textContent = done ? 'انتهى الوقت!' : (h ? ar(h) + ':' : '') + z(Math.floor(s / 60) % 60) + ':' + z(s % 60);
  });
  if (ring) { beep(); navigator.vibrate && navigator.vibrate([300, 150, 300]); }
  document.documentElement.style.setProperty('--th', timers.length ? el.offsetHeight + 10 + 'px' : '0px');
}
const stayAwake = () => awake(timers.length > 0 || document.body.classList.contains('cooking'));
setInterval(tick, 1000);
let lock; const awake = async on => { try { if (on) { if (!lock || lock.released) lock = await navigator.wakeLock.request('screen'); } else if (lock) { lock.release(); lock = null; } } catch {} };

// ---------- الشاشات ----------
let fav = load('mama-fav', []), recent = load('mama-recent', []), shop = load('mama-shop', []), have = load('mama-have', []);
let unit = load('mama-unit', '');
const scale = {}, ticks = {};
const hit = (w, s) => { const a = w.replace(/^ال(?=..)/, ''); return s.includes(a) || s.includes(same(a)); };
const list = (a, showCat) => `<ul class="list">${a.map(r => { const sub = r.sub ? fmt(r.sub) : showCat ? catName(r.cat) : ''; return `<li><a href="#r-${r.id}"><b>${fmt(r.title)}</b>${sub ? `<span>${sub}</span>` : ''}</a><button class="heart" data-do="fav" data-v="${r.id}" aria-pressed="${fav.includes(r.id)}" aria-label="المفضلة: ${esc(plain(r.title))}">${HEART}</button></li>`; }).join('')}</ul>`;

function home() {
  const words = norm($('q').value).split(' ').filter(Boolean);
  if (words.length) {
    const l = idx.filter(e => words.every(w => hit(w, e.t) || hit(w, e.b))).sort((a, b) => words.every(w => hit(w, b.t)) - words.every(w => hit(w, a.t))).map(e => e.r);
    $('out').innerHTML = l.length ? `<p class="hint found" role="status">${total(l.length)}</p>` + list(l, 1) : empty('', 'لم نجد هذه الوصفة. جرّبي كلمة أقصر.'); return;
  }
  const last = recent.map(byId).filter(Boolean).slice(0, 3);
  $('out').innerHTML = `${load('mama-seen', 0) ? '' : `<div class="card hello"><p><b>أول مرة هنا؟</b> جولة قصيرة تعرّفك على كل شيء.</p><div class="row"><a class="btn main" href="#guide">ابدئي الجولة</a><button class="btn quiet" data-do="seen">لا، شكراً</button></div></div>`}<div class="tiles">${CATEGORIES.map(c => `<a class="c-${c.id}" href="#c-${c.id}">${pic(c.id)}<b>${c.name}</b><span>${count(BOOK.filter(r => r.cat === c.id).length)}</span></a>`).join('')}</div>
  <div class="row"><a class="btn" href="#all">${LIST}كل الوصفات وتصفيتها</a></div><div class="row"><a class="btn" href="#shop">${CART}قائمة التسوّق</a><a class="btn" href="#convert">${SCALE}تحويل المقاييس</a></div>${last.length ? `<h3>آخر ما فتحتِ</h3>${list(last, 1)}` : ''}`;
}
function category(c) {
  const a = BOOK.filter(r => r.cat === c.id);
  return `<div class="bar">${BACK}</div><h2>${c.name}</h2>` + (a.length ? browse('c-' + c.id, a) : empty(pic(c.id), `لا توجد وصفات في قسم «${c.name}» بعد.`)) + `<div class="row"><a class="btn" href="#add">${ico('M12 4v16M4 12h16')}إضافة وصفة إلى ${c.name}</a></div>`;
}
// قائمة مع تصفية وترتيب وعدد النتائج. الاختيارات تبقى لكل شاشة حتى تُغلق.
const filters = {}, NONE = () => ({ cats: [], tags: [], sort: 'book', open: false });
function browse(key, base) {
  const f = filters[key] || (filters[key] = NONE()), x = { fav, have, recent }, whole = key === 'all';
  const a = sortRecipes(base.filter(r => passes(r, f, x)), f.sort, x), on = f.cats.length + f.tags.length;
  const chip = (kind, v, name, n) => `<button data-do="filter" data-k="${kind}" data-v="${v}" aria-pressed="${f[kind].includes(v)}">${name} <small>${ar(n)}</small></button>`;
  const cats = whole || key === 'fav' ? CATEGORIES.map(c => [c, base.filter(r => r.cat === c.id).length]).filter(([c, n]) => n || f.cats.includes(c.id)) : [];
  const tags = Object.entries(TAGS).filter(([id]) => !(id === 'fav' && key === 'fav')).map(([id, [name, test]]) => [id, name, base.filter(r => test(r, x)).length]).filter(([id, , n]) => f.tags.includes(id) || (n > 0 && n < base.length));
  const tools = base.length < 2 ? '' : `<details class="sift" data-sift="${key}" ${f.open ? 'open' : ''}><summary>تصفية وترتيب${on ? ` (${ar(on)})` : ''}</summary>
  ${cats.length > 1 ? `<b>القسم</b><div class="chips">${cats.map(([c, n]) => chip('cats', c.id, c.name, n)).join('')}</div>` : ''}
  ${tags.length ? `<b>الصفات</b><div class="chips">${tags.map(([id, name, n]) => chip('tags', id, name, n)).join('')}</div><p class="hint">يمكنك اختيار أكثر من واحدة. «بلا بيض» و«بلا مكسرات» حسب المكتوب في الوصفة فقط. للحساسية اقرئي العلب أيضاً.</p>` : ''}
  <label class="field"><b>الترتيب</b><select data-sort="${key}">${Object.entries(SORTS).filter(([id]) => id !== 'near' || have.length || f.sort === id).map(([id, n]) => `<option value="${id}" ${f.sort === id ? 'selected' : ''}>${n}</option>`).join('')}</select></label></details>`;
  return `<div class="found"><p class="hint" role="status">${on ? `${total(a.length)} من ${ar(base.length)}` : total(a.length)}</p>${on ? `<button class="btn quiet" data-do="unfilter" data-v="${key}">إلغاء التصفية</button>` : ''}</div>${tools}` + (a.length ? list(a, whole || key === 'fav') : empty('', 'لا توجد وصفة بهذه الاختيارات. ألغي واحداً منها.'));
}
const all = () => `<div class="bar">${BACK}</div><h2>كل الوصفات</h2>${browse('all', BOOK)}`;
const favourites = () => { const a = BOOK.filter(r => fav.includes(r.id)); return '<h2>المفضلة</h2>' + (a.length ? browse('fav', a) : empty('', 'اضغطي على القلب بجانب أي وصفة لتظهر هنا.')); };

const bar = (r, on) => `<div class="bar">${BACK}<button class="switch" role="switch" aria-checked="${on}" data-do="edit">السماح بالتعديل<i></i></button></div>`;
function recipe(r) {
  const k = scale[r.id] || 1, t = ticks[r.id] || (ticks[r.id] = new Set()); let n = 0;
  const hasI = r.parts.some(p => p.t === 'i'), hasS = r.parts.some(p => p.t === 's');
  return `<article>${bar(r, false)}<h2>${fmt(r.title)}</h2>${r.sub ? `<p class="sub">${fmt(r.sub)}</p>` : ''}
  <div class="row">${hasS ? `<a class="btn main" href="#k-${r.id}">${POT}ابدئي الطبخ</a>` : ''}<button class="btn" data-do="fav" data-v="${r.id}" aria-pressed="${fav.includes(r.id)}">${HEART}<span>${fav.includes(r.id) ? 'في المفضلة' : 'أضيفي للمفضلة'}</span></button></div>
  ${halalCard(r)}${jumps(r)}
  ${hasI ? `<b>الكمية</b><div class="seg">${[[.5, 'نصف'], [1, 'عادية'], [2, 'ضعف'], [3, '٣ أضعاف']].map(([v, l]) => `<button data-do="scale" data-v="${v}" aria-pressed="${v === k}">${l}</button>`).join('')}</div>${k === 1 ? '' : '<p class="hint">تغيّرت أرقام المقادير فقط. الطريقة والوقت مكتوبان للكمية العادية.</p>'}${unitBar(r, k)}` : ''}
  ${r.parts.map((p, i) => `<div id="p-${i}" class="here"></div>` + (p.h ? `<h3>${fmt(p.h)}</h3>` : '') + (p.t === 'i' ? `<ul class="ing">${p.x.map(x => `<li><label><input type="checkbox" data-tick="${n}" ${t.has(n++) ? 'checked' : ''}><span>${line(x, k)}</span></label></li>`).join('')}</ul>` : p.t === 's' ? `<ul class="steps">${p.x.map(x => `<li>${fmt(x)}</li>`).join('')}</ul>` : `<div class="note">${p.x.map(x => `<p>${fmt(x)}</p>`).join('')}</div>`)).join('')}
  ${hasI ? `<div class="row"><button class="btn" data-do="toshop">${CART}أضيفي المقادير لقائمة التسوّق</button></div>` : ''}<div class="row"><button class="btn" data-do="share">${SHARE}أرسلي الوصفة</button></div>
  ${(r.check || []).length ? `<div class="check"><h3>للتأكد من الدفتر</h3><ul>${r.check.map(x => `<li>${fmt(x)}</li>`).join('')}</ul></div>` : ''}
  ${(r.pages || []).length ? `<div id="p-photo" class="here"></div><h3>${RECIPES.some(b => b.id === r.id) ? 'صورة الصفحة الأصلية' : 'الصور'}</h3><p class="hint">اضغطي على الصورة لتكبيرها.</p><div class="shots">${r.pages.map((p, i) => `<a href="#p-${i}-${r.id}"><img loading="lazy" src="${photoURL(p)}" alt="صورة ${ar(i + 1)}: ${esc(plain(r.title))}"></a>`).join('')}</div>` : ''}</article>`;
}
// تنبيه الحلال مع البديل
function halalCard(r) {
  const a = halalNotes(r); if (!a.length) return '';
  return `<div class="card halal"><h3>${a[0].level === 'no' ? 'انتبهي: فيها ما ليس حلالاً' : 'تأكدي أنه حلال'}</h3>${a.map(n => `<p><b>${ingName(n.id)}:</b> ${n.why}</p><button class="btn" data-do="swapto" data-v="${n.id}">بديل ${ingName(n.id)}</button>`).join('')}</div>`;
}
// الانتقال بين أجزاء الوصفة الطويلة
function jumps(r) {
  const at = r.parts.map((p, i) => [i, p.h]).filter(p => p[1]); if ((r.pages || []).length) at.push(['photo', 'الصورة']);
  return at.length < 3 ? '' : `<div class="jump" role="group" aria-label="انتقلي إلى">${at.map(([i, h]) => `<button data-do="jump" data-v="p-${i}">${fmt(h)}</button>`).join('')}</div>`;
}

// المقدار كما في الدفتر، وتحته ما يعادله. كلام الدفتر لا يتغير أبداً.
const line = (x, k) => { const c = convertLine(x, k, unit); return fmt(scaleLine(x, k)) + (c ? ` <small class="eq">≈ ${fmt(c)}</small>` : ''); };
function unitBar(r, k) {
  const all = r.parts.filter(p => p.t === 'i').flatMap(p => p.x), can = ['g', 'cup'].filter(u => all.some(x => convertLine(x, k, u)));
  if (!can.length) return '';
  return `<b>القياس</b><div class="seg three">${[['', 'كما هي'], ['g', 'بالغرام'], ['cup', 'بالأكواب']].map(([v, l]) => `<button data-do="unit" data-v="${v}" aria-pressed="${v === unit}">${l}</button>`).join('')}</div>${!unit ? '' : !can.includes(unit) ? `<p class="hint">مقادير هذه الوصفة مكتوبة ${unit === 'g' ? 'بالغرام' : 'بالأكواب والملاعق'} من قبل.</p>` : `<p class="hint">الأرقام بعد علامة ≈ تقريبية.${unit === 'g' && all.some(vagueSpoon) ? ' كلمة «م.» وحدها لا نحوّلها، لأنها قد تكون ملعقة كبيرة أو صغيرة.' : ''}</p>`}`;
}

// وضع الطبخ: خطوة واحدة كبيرة في كل شاشة
let step = 0;
function cook(r) {
  const steps = r.parts.filter(p => p.t === 's').flatMap(p => p.x.map(x => ({ h: p.h, x }))), k = scale[r.id] || 1;
  step = Math.max(0, Math.min(step, steps.length - 1)); save('mama-step', { id: r.id, step, at: Date.now() }); const s = steps[step], m = s ? minutesIn(s.x) : 0, last = step === steps.length - 1;
  if (!s) return `<div class="bar">${BACK}</div>` + empty('', 'لم تُكتب طريقة لهذه الوصفة بعد.');
  return `<div class="cook"><div><div class="bar"><button class="back" data-do="back">${X}خروج</button><b>خطوة ${ar(step + 1)} من ${ar(steps.length)}</b></div><div class="prog"><i style="width:${(step + 1) / steps.length * 100}%"></i></div></div>
  <div class="step"><p class="sub">${fmt(r.title)}${s.h && s.h !== 'الطريقة' ? ' · ' + fmt(s.h) : ''}</p><p class="big">${fmt(s.x)}</p>${m ? `<button class="btn" data-do="timer" data-v="${m}">${CLOCK}ابدئي المؤقت: ${m >= 60 && m % 60 === 0 ? (m === 60 ? 'ساعة' : m === 120 ? 'ساعتان' : ar(m / 60) + ' ساعات') : m === 90 ? 'ساعة ونصف' : m === 2 ? 'دقيقتان' : ar(m) + (m < 11 ? ' دقائق' : ' دقيقة')}</button><p class="hint">أبقي التطبيق مفتوحاً وارفعي الصوت حتى تسمعي الجرس.</p>` : ''}
  <details><summary>المقادير</summary>${r.parts.filter(p => p.t === 'i').map(p => `${p.h ? `<b>${fmt(p.h)}</b>` : ''}<ul class="steps">${p.x.map(x => `<li>${line(x, k)}</li>`).join('')}</ul>`).join('')}</details></div>
  <div class="two"><button class="btn" data-do="prev" ${step ? '' : 'disabled'}>السابق</button><button class="btn main" data-do="${last ? 'finish' : 'next'}">${last ? 'انتهينا، بالعافية!' : 'التالي'}</button></div></div>`;
}

// ماذا أطبخ بما عندي
const need1 = n => n === 1 ? 'ينقصك شيء واحد' : n === 2 ? 'ينقصك شيئان' : 'ينقصك ٣ أشياء';
const alt = g => g.map(ingName).join(' أو ');
function pantry() {
  const freq = {}; BOOK.forEach(r => needOf(r).flat().forEach(i => freq[i] = (freq[i] || 0) + 1));
  const quick = Object.keys(freq).filter(i => !i.startsWith('x:') && !have.includes(i)).sort((a, b) => freq[b] - freq[a]).slice(0, 14);
  const groups = [[], [], [], []], all = BOOK.filter(r => needOf(r).length);
  if (have.length) all.forEach(r => { const m = missing(r, have); if (m.length < 4 && m.length < needOf(r).length) groups[m.length].push([r, m]); });
  return `<h2>ماذا أطبخ بما عندي؟</h2><p class="hint">اكتبي المكونات الموجودة في بيتك، وستظهر الوصفات التي تناسبها. الماء والملح محسوبان دائماً.</p>
  <form class="ask" data-form="have"><input type="text" name="t" placeholder="مثال: بيض، طحين، سكر" aria-label="المكونات الموجودة عندك" autocomplete="off" enterkeyhint="done"><button class="btn main">أضيفي</button></form>
  ${have.length ? `<b>عندي الآن (اضغطي لحذف أي شيء)</b><div class="chips">${have.map(i => `<button aria-pressed="true" data-do="unhave" data-v="${esc(i)}" aria-label="حذف ${esc(ingName(i))}">${esc(ingName(i))} ✕</button>`).join('')}</div>` : ''}
  ${quick.length ? `<b>اضغطي على ما هو موجود</b><div class="chips">${quick.map(i => `<button data-do="have" data-v="${i}">${ingName(i)}</button>`).join('')}</div>` : ''}
  ${have.length ? `<button class="btn quiet" data-do="clearhave">امسحي الكل وابدئي من جديد</button>` : ''}
  ${groups.map((g, n) => g.length ? `<h3>${n ? need1(n) : 'تستطيعين عملها الآن'} <small>(${ar(g.length)})</small></h3><ul class="list">${g.map(([r, m]) => `<li><a href="#r-${r.id}"><b>${fmt(r.title)}</b><span>${n ? 'ينقصك: ' + esc(m.map(alt).join('، ')) : 'كل المكونات عندك'}</span></a></li>${n ? `<li><div class="chips"><button data-do="buy" data-v="${esc(m.map(g => g[0]).join('|'))}">أضيفي الناقص للتسوّق</button>${m.flat().filter(i => SUBS[i]).slice(0, 3).map(i => `<button data-do="swapto" data-v="${i}">بديل ${ingName(i)}؟</button>`).join('')}</div></li>` : ''}`).join('')}</ul>` : '').join('')}
  ${have.length && !groups.some(g => g.length) ? empty('', 'لا توجد وصفة قريبة بعد. أضيفي مكونات أكثر.') : ''}`;
}

// البدائل
let ask = { q: '' };
function subCard() {
  if (!ask.q) return '';
  const a = answerSub(ask.q); let out = '';
  if (a && a.entry) {
    const [amount, opts, note] = a.entry, from = ingName(a.from), line = o => `<li><b>${o[1]}</b><br>${fmt(o[2])}</li>`;
    out = `<div class="card"><h3>بدل ${amount}</h3>${a.match ? `<p><b>نعم، يمكنك استخدام ${ingName(a.to)} بدل ${from}.</b></p><p>${fmt(a.match[2])}</p>${opts.length > 1 ? '<p><b>وهناك بدائل أخرى:</b></p>' : ''}` : a.to ? `<p>ليس عندنا أن ${ingName(a.to)} يصلح بدل ${from}. هذه هي البدائل المعروفة:</p>` : ''}<ul class="steps">${opts.filter(o => o !== a.match).map(line).join('')}</ul>${note ? `<p><b>انتبهي:</b> ${note}</p>` : ''}</div>`;
  } else out = `<div class="card"><p>${a ? `لا نعرف بديلاً جيداً لمكوّن «${ingName(a.from)}».` : 'لم نجد هذا المكوّن. اكتبي اسمه فقط، مثل: زبدة.'}</p></div>`;
  return out;
}
const swap = () => `<h2>بدائل المكونات</h2><p class="hint">اكتبي المكوّن الناقص، أو اسألي: هل أستطيع استبدال الزبدة بالزيت؟</p>
  <form class="ask" data-form="swap"><input type="text" name="t" value="${esc(ask.q)}" placeholder="مثال: بديل البيض" aria-label="سؤالك عن البديل" autocomplete="off" enterkeyhint="search"><button class="btn main">اسألي</button></form>
  ${subCard()}<h3>الأكثر سؤالاً</h3><div class="chips">${['egg', 'butter', 'milk', 'oil', 'sugar', 'flour', 'bakingpowder', 'vanilla', 'cocoa', 'creamcheese', 'condensed', 'qishta', 'whipcream', 'yogurt', 'honey', 'yeast', 'powdersugar', 'lemon'].map(i => `<button data-do="swapto" data-v="${i}">${ingName(i)}</button>`).join('')}</div>`;

// تحويل المقاييس: المقادير، الفرن، القالب
let conv = { n: '١', u: 'cup', i: 'flour', from: 4, to: 5, ...load('mama-conv', {}) };
const CONV_UNITS = [['cup', 'كوب'], ['tbsp', 'ملعقة كبيرة'], ['tsp', 'ملعقة صغيرة'], ['g', 'غرام'], ['ml', 'مل'], ['oz', 'أونصة']];
const cupName = id => CUP_NAME[id] || ingName(id), CUP_IDS = Object.keys(CUP_G).sort((a, b) => cupName(a).localeCompare(cupName(b), 'ar'));
function convOut() {
  const n = parseNum(conv.n), ml = toMl(n, conv.u, conv.i), g = toG(n, conv.u, conv.i);
  if (!n) return '<p>اكتبي رقماً، مثل: ٢ أو ½ أو ٢٥٠</p>';
  const dec = v => ar(v >= 10 ? Math.round(v) : Math.round(v * 10) / 10).replace('.', '٫');
  const rows = [['g', 'بالميزان', grams(g) + ' غرام'], ['cup', 'بالأكواب والملاعق', spoons(ml)], ['ml', 'بالمليلتر', grams(ml) + ' مل'], ['oz', 'بالأونصة', dec(g / 28.35) + ' أونصة']];
  return `<p>${niceNumber(n) && n < 20 ? fmt(niceNumber(n)) : dec(n)} ${CONV_UNITS.find(u => u[0] === conv.u)[1]} ${cupName(conv.i)} ≈</p>${rows.filter(r => r[0] !== conv.u && !(WORDS[conv.u] && r[2] === amount(n, conv.u))).map(([, l, v], i) => `<p class="res${i ? '' : ' first'}"><span>${l}</span><b>${fmt(v)}</b></p>`).join('')}`;
}
function panOut() {
  const k = PANS[conv.to][1] / PANS[conv.from][1];
  return Math.abs(k - 1) < .08 ? '<p><b>القالبان متقاربان. استخدمي المقادير نفسها.</b></p>' : `<p>اضربي كل المقادير في:</p><p class="res first"><b>${fmt(niceNumber(k))}</b></p><p class="hint">هذا لارتفاع الكيكة نفسه. ${k > 1 ? 'القالب الأكبر قد يحتاج وقتاً أطول' : 'القالب الأصغر قد ينضج أسرع'}، فافحصيها بعود خشب.</p>`;
}
const pick = (f, list, label) => `<select data-conv="${f}" aria-label="${label}">${list.map(([v, n]) => `<option value="${v}" ${String(conv[f]) === String(v) ? 'selected' : ''}>${n}</option>`).join('')}</select>`;
const pans = PANS.map((p, i) => [i, ar(p[0]) + ' سم']);
const convert = () => `<div class="bar">${BACK}</div><h2>تحويل المقاييس</h2>
  <label class="field"><b>الكمية</b><input type="text" data-conv="n" value="${esc(conv.n)}" autocomplete="off" enterkeyhint="done"></label>
  <div class="fracs">${['½', '¼', '¾', '⅓', '⅔'].map(f => `<button data-do="convfrac" data-v="${f}">${f}</button>`).join('')}<button data-do="convfrac" data-v="">مسح</button></div>
  <div class="seg three" id="units">${CONV_UNITS.map(([v, n]) => `<button data-do="convunit" data-v="${v}" aria-pressed="${v === conv.u}">${n}</button>`).join('')}</div>
  <label class="field"><b>المكوّن</b>${pick('i', CUP_IDS.map(i => [i, cupName(i)]), 'المكوّن')}</label>
  <div class="card" id="conv-out" aria-live="polite">${convOut()}</div><p class="hint">الوزن تقريبي، لأن الطحين المضغوط في الكوب أثقل. الميزان أدق دائماً.</p>
  <h3>حرارة الفرن</h3><table><thead><tr><th>مئوية</th><th>فهرنهايت</th><th>الغاز</th><th>الفرن</th></tr></thead><tbody>${OVEN.map(([c, f, g, t]) => `<tr><td>${ar(c)}°</td><td>${ar(f)}°</td><td>${fmt(g)}</td><td>${t}</td></tr>`).join('')}</tbody></table><p class="hint">إذا كان الفرن بمروحة، أنقصي ٢٠ درجة مئوية.</p>
  <h3>قالبي حجمه مختلف</h3><label class="field"><b>قالب الوصفة</b>${pick('from', pans, 'قالب الوصفة')}</label><label class="field"><b>القالب الذي عندي</b>${pick('to', pans, 'القالب الذي عندي')}</label><div class="card" id="pan-out" aria-live="polite">${panOut()}</div>
  <h3>مقاسات سريعة</h3><ul class="steps">${['الكوب = ٢٤٠ مل = ١٦ ملعقة كبيرة', 'الملعقة الكبيرة = ٣ ملاعق صغيرة = ١٥ مل', 'الملعقة الصغيرة = ٥ مل', 'البيضة الكبيرة من دون قشر ≈ ٥٠ غ (البياض ٣٣ والصفار ١٧)', 'إصبع الزبدة الأمريكي = [1/2] كوب ≈ ١١٣ غ', 'ظرف الخميرة الفورية (٧ غ) ≈ ٢[1/4] ملعقة صغيرة', 'ظرف البيكنج باودر (١٠ غ) ≈ ملعقتان صغيرتان'].map(x => `<li>${fmt(x)}</li>`).join('')}</ul>
  <div class="note"><p><b>كيف نقيس الطحين؟</b> نغرفه بالملعقة إلى الكوب من دون ضغط، ثم نمسح الزائد بالسكين.</p></div>`;
const reconv = () => { save('mama-conv', conv); $('conv-out').innerHTML = convOut(); $('pan-out').innerHTML = panOut(); };

// التسوّق
const shopping = () => `<div class="bar">${BACK}</div><h2>قائمة التسوّق</h2>${shop.length ? `<p class="hint" id="left">${leftText()}</p>` : ''}<form class="ask" data-form="shop"><input type="text" name="t" placeholder="مثال: حليب" aria-label="أضيفي شيئاً للقائمة" autocomplete="off" enterkeyhint="done"><button class="btn main">أضيفي</button></form>
  ${shop.length ? `<ul class="ing">${shop.map((s, i) => `<li><label><input type="checkbox" data-shop="${i}" ${s.ok ? 'checked' : ''}><span>${fmt(s.t)}</span></label></li>`).join('')}</ul><div class="row"><button class="btn" data-do="shareshop">${SHARE}أرسلي القائمة</button><button class="btn" data-do="bought">امسحي ما اشتريته</button><button class="btn quiet" data-do="clearshop">امسحي القائمة كلها</button></div>` : empty(CART, 'القائمة فارغة. أضيفي ما تحتاجينه، أو اضغطي «أضيفي المقادير» داخل أي وصفة.')}`;
const leftText = () => { const n = shop.filter(s => !s.ok).length; return n ? `بقي ${ar(n)} من ${ar(shop.length)}` : 'اشتريتِ كل شيء!'; };
function toShop(items) { const add = items.filter(t => !shop.some(s => s.t === t && !s.ok)); shop.push(...add.map(t => ({ t }))); save('mama-shop', shop); toast(add.length ? 'أُضيفت إلى قائمة التسوّق' : 'موجودة في القائمة من قبل', 'افتحيها', () => location.hash = 'shop'); }

// الإعدادات
const opt = (k, v, name, pre = '') => `<button data-do="pref" data-k="${k}" data-v="${v}" aria-pressed="${String(prefs[k]) === String(v)}">${pre}${name}</button>`;
function options() {
  const gone = Object.values(over).filter(r => r.del);
  return `<h2>الإعدادات</h2><div class="jump" role="group" aria-label="انتقلي إلى">${[['size', 'حجم الخط'], ['color', 'اللون'], ['look', 'الإضاءة'], ['safe', 'حفظ الوصفات'], ['help', 'المساعدة']].map(([i, n]) => `<button data-do="jump" data-v="o-${i}">${n}</button>`).join('')}</div>
  <h3 id="o-size" class="here">حجم الخط</h3><div class="opts">${SIZES.map(([v, n]) => opt('size', v, `<span style="font-size:${v}px">${n}</span>`)).join('')}</div>
  <h3>شكل الخط</h3><div class="opts">${FONTS.map(([v, n, f]) => opt('font', v, `<span style='font-family:${f}'>${n}</span>`)).join('')}</div>
  <h3>سماكة الخط</h3><div class="opts">${opt('bold', '', 'عادية')}${opt('bold', '1', '<b>عريضة</b>')}</div>
  <h3 id="o-color" class="here">لون التطبيق</h3><div class="opts">${COLORS.map(([v, n, c]) => opt('color', v, n, `<i style="background:${c}"></i>`)).join('')}</div>
  <h3>لون الورق</h3><div class="opts">${PAPERS.map(([v, n, c]) => opt('paper', v, n, `<i style="background:${c}"></i>`)).join('')}</div><p class="hint">يظهر لون الورق في الوضع الفاتح.</p>
  <h3 id="o-look" class="here">الإضاءة</h3><div class="opts">${LOOKS.map(([v, n]) => opt('look', v, n)).join('')}</div>
  <div class="row"><button class="btn quiet" data-do="plainlook">رجّعي الشكل الأصلي</button></div>
  <h3 id="o-safe" class="here">حفظ الوصفات</h3><p id="cloud">${cloudText()}</p>${cloud === 'login' ? '<div class="row"><a class="btn main" href="/login">دخول</a></div>' : ''}
  <p class="hint">النسخة الاحتياطية ملف فيه الوصفات التي أضفتِها أو عدّلتِها، مع صورها والمفضلة.</p>
  <div class="row"><button class="btn" data-do="backup">احفظي نسخة احتياطية</button><button class="btn" data-do="pickbackup">استرجعي من نسخة</button></div><input type="file" id="backup" accept="application/json,.json" hidden>
  ${gone.length ? `<h3>وصفات محذوفة</h3><ul class="list">${gone.map(r => `<li><a><b>${fmt(r.title)}</b></a><button class="btn" style="width:auto" data-do="restore" data-v="${r.id}">استرجاع</button></li>`).join('')}</ul>` : ''}
  <h3 id="o-help" class="here">المساعدة</h3><div class="row"><a class="btn" href="#guide">${HELP}ماذا يستطيع التطبيق؟</a></div>`;
}

// الجولة: كل ما في التطبيق، وكل سطر يفتح مكانه
const GUIDE = [
  ['الوصفات', 'اكتبي اسم الوصفة أو أي مكوّن في البحث. أو افتحي كل الوصفات، وصفّيها ورتّبيها كما تريدين.', 'all', 'كل الوصفات'],
  ['داخل الوصفة', 'غيّري الكمية إلى نصف أو ضعف، وحوّلي المقادير إلى غرامات أو أكواب. الكلمة المظللة بالأصفر قراءتها غير مؤكدة، وصورة الدفتر موجودة في الأسفل.'],
  ['ابدئي الطبخ', 'خطوة واحدة كبيرة في كل شاشة، ومؤقت جاهز لكل وقت مكتوب. تستطيعين تشغيل أكثر من مؤقت.'],
  ['عندي', 'اختاري ما في بيتك، ونقول لك ماذا تطبخين وما الذي ينقصك.', 'pantry', 'ماذا عندي؟'],
  ['إضافة', 'صوّري وصفة، أو اكتبيها، أو الصقيها كاملة من واتساب ونرتّبها لك.', 'add', 'أضيفي وصفة'],
  ['البدائل', 'نقصك مكوّن؟ اسألي عن بديله. وإذا كان في الوصفة شيء ليس حلالاً ننبّهك ونقترح بديلاً.', 'swap', 'البدائل'],
  ['التسوّق والمقاييس', 'قائمة تسوّق ترسلينها لمن يشتري، وتحويل الأكواب وحرارة الفرن وحجم القالب.', 'shop', 'قائمة التسوّق'],
  ['الشكل كما تحبين', 'كبّري الخط، وغيّري الألوان والإضاءة.', 'options', 'الإعدادات'],
];
const guide = () => `<div class="bar">${BACK}</div><h2>ماذا يستطيع التطبيق؟</h2>${GUIDE.map(([h, t, to, label]) => `<div class="card"><h3>${h}</h3><p>${t}</p>${to ? `<div class="row"><a class="btn" href="#${to}">${label}</a></div>` : ''}</div>`).join('')}<div class="row"><a class="btn main" href="#home-page" data-do="seen">فهمت، لنبدأ</a></div>`;

// ---------- إضافة وتعديل ----------
let draft = null, lastCat = '';
const KIND = { i: ['المقادير', 'كل مكوّن في سطر\nمثال:\n٢ كوب طحين\n٣ بيضات'], s: ['الطريقة', 'كل خطوة في سطر'], n: ['ملاحظات', 'أي ملاحظة'] };
const toDraft = r => ({ id: r.id, cat: r.cat, title: soft(r.title), sub: soft(r.sub || ''), pages: [...(r.pages || [])], check: [...(r.check || [])], parts: r.parts.map(p => ({ t: p.t, h: soft(p.h || ''), text: p.x.map(soft).join('\n'), raw: p.x, rawH: p.h || '' })) });
const newDraft = () => ({ isNew: 1, id: 'n-' + uid(), cat: lastCat, title: '', sub: '', pages: [], check: [], parts: ['i', 's'].map(t => ({ t, h: KIND[t][0], text: '', raw: [], rawH: '' })) });
const keepDraft = () => { if (draft && draft.isNew) save('mama-draft', draft); };
// السطر الذي لم يتغير يبقى كما هو، حتى العلامة الصفراء
function fromDraft(d) {
  const old = d.isNew ? null : byId(d.id), back = (s, raw) => raw.find(x => soft(x) === s) ?? hard(s), sure = old && (old.check || []).length && !d.check.length ? s => s.replace(/[{}]/g, '') : s => s;
  return { id: d.id, cat: d.cat, title: sure(back(d.title.trim(), old ? [old.title] : [])), sub: sure(back(d.sub.trim(), old ? [old.sub || ''] : [])), keys: old ? old.keys || '' : '', pages: d.pages, check: d.check,
    parts: d.parts.map(p => ({ t: p.t, h: sure(back(p.h.trim(), [p.rawH])), x: p.text.split('\n').map(s => s.trim()).filter(Boolean).map(s => sure(back(s, p.raw))) })).filter(p => p.x.length) };
}
const sig = r => JSON.stringify([r.cat, r.title, r.sub || '', r.pages || [], r.check || [], r.parts.map(p => [p.t, p.h || '', p.x])]);
function editor() {
  const d = draft, old = !d.isNew && over[d.id];
  return `<div class="editing">${d.isNew ? `<h2>إضافة وصفة جديدة</h2><p class="hint">صوّري الوصفة، أو اكتبيها، أو الصقيها كاملة.</p>` : bar(d, true)}
  ${d.isNew ? photos(d) + `<details class="paste"><summary>عندي وصفة مكتوبة، أريد لصقها</summary><textarea id="paste" rows="5" placeholder="الصقي الوصفة كاملة هنا" aria-label="الوصفة كاملة"></textarea><div class="row"><button class="btn main" data-do="paste">رتّبيها لي</button></div><p class="hint">نوزّع الأسطر على المقادير والطريقة من دون تغيير أي كلمة. راجعيها قبل الحفظ.</p></details>` : ''}
  <label class="field"><b>اسم الوصفة</b><input type="text" data-f="title" value="${esc(d.title)}" placeholder="مثال: كيكة التمر" autocomplete="off"></label>
  <div class="field"><b>القسم</b><div class="opts">${CATEGORIES.map(c => `<button data-do="cat" data-v="${c.id}" aria-pressed="${d.cat === c.id}">${c.name}</button>`).join('')}</div></div>
  ${d.isNew ? '' : `<label class="field"><b>وصف قصير</b><input type="text" data-f="sub" value="${esc(d.sub)}" autocomplete="off"></label>`}
  ${d.parts.map((p, i) => `<div class="part"><div class="top"><input type="text" data-f="h" data-i="${i}" value="${esc(p.h)}" placeholder="العنوان" aria-label="عنوان الجزء">${`<button class="x" data-do="delpart" data-v="${i}" aria-label="حذف هذا الجزء">${X}</button>`}</div>
  <textarea rows="${p.t === 'n' ? 2 : 4}" data-f="text" data-i="${i}" placeholder="${KIND[p.t][1]}" aria-label="${KIND[p.t][0]}">${esc(p.text)}</textarea>${p.t === 'i' ? `<p class="hint">للكسور اضغطي:</p><div class="fracs">${['½', '¼', '¾', '⅓', '⅔'].map(f => `<button data-do="frac" data-i="${i}" data-v="${f}">${f}</button>`).join('')}</div>` : ''}</div>`).join('')}
  <div class="row"><button class="btn" data-do="part" data-v="i">+ مقادير</button><button class="btn" data-do="part" data-v="s">+ طريقة</button><button class="btn" data-do="part" data-v="n">+ ملاحظة</button></div>
  ${d.check.length ? `<div class="check"><h3>للتأكد من الدفتر</h3><p class="hint">صحّحي الكلمة في مكانها إذا لزم، ثم اضغطي «تأكدت».</p><ul>${d.check.map((x, i) => `<li>${fmt(x)}<button class="btn" data-do="checked" data-v="${i}">تأكدت</button></li>`).join('')}</ul></div>` : ''}
  ${d.isNew ? '' : photos(d) + `<div class="row">${old ? '<button class="btn" data-do="previous">استرجاع النسخة السابقة</button>' : ''}<button class="btn" data-do="delete">حذف الوصفة</button></div>`}
  <div class="savebar"><div class="two"><button class="btn main" data-do="save">${d.isNew ? 'حفظ الوصفة' : 'حفظ التعديلات'}</button><button class="btn" data-do="cancel">${d.isNew ? 'مسح' : 'إلغاء'}</button></div></div></div>`;
}
const photos = d => `<div class="row"><button class="btn" data-do="pick">${CAM}${d.pages.length ? 'إضافة صورة أخرى' : 'صوّري أو اختاري صورة'}</button><input type="file" id="file" accept="image/*" multiple hidden></div>
  ${d.pages.length ? `<div class="shots">${d.pages.map((p, i) => `<div><img src="${photoURL(p)}" alt="صورة ${ar(i + 1)}"><button class="x" data-do="delshot" data-v="${i}" aria-label="حذف الصورة ${ar(i + 1)}">${X}</button></div>`).join('')}</div>` : ''}`;
const grow = el => { const y = scrollY; el.style.height = 'auto'; el.style.height = el.scrollHeight + 4 + 'px'; if (scrollY !== y) scrollTo(0, y); };
function drawEditor() { const y = scrollY; $('view').innerHTML = editor(); document.querySelectorAll('textarea').forEach(grow); scrollTo(0, y); }
function commit(quiet) {
  const d = draft, rec = fromDraft(d), old = d.isNew ? null : byId(d.id);
  if (d.isNew) {
    if (!rec.title) return toast('اكتبي اسم الوصفة أولاً'), $('view').querySelector('[data-f=title]').focus(), false;
    if (!rec.cat) return toast('اختاري القسم'), $('view').querySelector('[data-do=cat]').scrollIntoView({ block: 'center' }), false;
    if (!rec.parts.length && !rec.pages.length) return toast('اكتبي المقادير، أو أضيفي صورة'), false;
  } else { if (!rec.title) rec.title = old.title; if (sig(rec) === sig(old)) { draft = null; return true; } }
  pendPics.push(...rec.pages.filter(p => p.startsWith('u-') && !pendPics.includes(p) && !(old && (old.pages || []).includes(p)))); save('mama-pend-pics', pendPics);
  const before = old && strip(old), ok = store(rec); draft = null;
  if (d.isNew) localStorage.removeItem('mama-draft');
  if (!ok) toast('ذاكرة الهاتف ممتلئة. احذفي بعض الملفات ثم احفظي من جديد.');
  else toast(d.isNew ? 'حُفظت الوصفة' : 'حُفظت التعديلات', 'تراجع', () => { store(before || { ...rec, del: true }); if (!before) { location.hash = 'c-' + rec.cat; } route(true); toast('رجعنا كما كانت'); });
  return rec;
}

// ---------- التنقل: كل شاشة لها عنوان بعد # حتى يعمل زر الرجوع في الهاتف ----------
const scrolls = {}, trail = []; let now = null, moves = 0;
function route(stay) {
  const h = location.hash, y = scrollY;
  if (!stay && Date.now() - toastAt > 400) $('toast').innerHTML = '';
  if (draft && !stay) { if (draft.isNew) keepDraft(), draft = null; else commit(); }
  const c = CATEGORIES.find(c => '#c-' + c.id === h), r = h.startsWith('#r-') && byId(h.slice(3)), k = h.startsWith('#k-') && byId(h.slice(3));
  const shot = h.match(/^#p-(\d+)-(.+)$/), album = shot && byId(shot[2]);
  const back = !stay && trail.length > 1 && trail[trail.length - 2] === h; // رجعنا إلى شاشة سابقة: نبقى في المكان نفسه
  if (!stay) { if (back) trail.pop(); else if (trail[trail.length - 1] !== h) trail.push(h); }
  if (album && (album.pages || [])[shot[1]]) { openPhoto(album, +shot[1]); if (now !== null && !$('view').hidden) { now = h; return; } } else closePhoto();
  if (c) lastCat = c.id;
  if (k && now !== h) { const s = load('mama-step', null); step = s && s.id === k.id && Date.now() - s.at < 6 * 36e5 ? s.step : 0; }
  if (!!k !== document.body.classList.contains('cooking')) { document.body.classList.toggle('cooking', !!k); stayAwake(); }
  if (/^#swap-/.test(h)) { const id = h.slice(6); if (SUBS[id] && ask.id !== id) ask = { id, q: 'بديل ' + ingName(id) }; }
  if (h === '#add' && !draft) draft = load('mama-draft', null) || newDraft();
  if (h === '#add' && draft.isNew && !draft.cat) draft.cat = lastCat;
  const editing = draft && (h === '#add' || h === '#r-' + draft.id);
  const view = editing ? editor() : k ? cook(k) : r || album ? recipe(r || album) : h === '#all' ? all() : h === '#guide' ? guide() : c ? category(c) : h === '#favourites' ? favourites() : h === '#pantry' ? pantry() : /^#swap/.test(h) ? swap() : h === '#shop' ? shopping() : h === '#convert' ? convert() : h === '#options' ? options() : null;
  const tab = h === '#favourites' ? 'fav' : h === '#pantry' ? 'pantry' : h === '#add' ? 'add' : /^#swap/.test(h) ? 'swap' : h === '#options' ? 'set' : 'home';
  $('home').hidden = view !== null; $('view').hidden = view === null;
  if (view === null) home(); else $('view').innerHTML = view;
  if (editing) document.querySelectorAll('textarea').forEach(grow);
  if (r && !stay) { recent = [r.id, ...recent.filter(x => x !== r.id)].slice(0, 60); save('mama-recent', recent); }
  document.querySelectorAll('#tabs a').forEach(a => a.dataset.tab === tab ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  scrollTo(0, stay ? y : k || editing || (r && !back) ? 0 : scrolls[h] || 0); now = h;
}
addEventListener('scroll', () => { if (now === location.hash && !/^#p-/.test(now)) scrolls[now] = scrollY; }, { passive: true });
addEventListener('hashchange', () => { moves++; route(); });
$('q').oninput = home;

const filterKey = () => location.hash === '#all' ? 'all' : location.hash === '#favourites' ? 'fav' : location.hash.slice(1);

// ---------- إرسال ونسخ ----------
async function send(title, text) {
  if (navigator.share) { try { await navigator.share({ title, text }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); toast('نُسخت. الصقيها في أي محادثة.'); } catch { toast('لم نستطع الإرسال من هذا المتصفح.'); }
}
const asData = b => new Promise((ok, no) => { const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = no; f.readAsDataURL(b); });
async function makeBackup() {
  const mine = Object.values(over).map(strip), photos = {}; let lost = 0;
  if (!mine.length && !fav.length) return toast('لا توجد وصفات مضافة أو معدّلة بعد. وصفات الدفتر موجودة دائماً.');
  toast('نجهّز النسخة…');
  for (const id of new Set(mine.flatMap(r => r.pages || []).filter(p => p.startsWith('u-')))) {
    try { let b = await photoBlob(id); if (!b) { const r = await fetch(photoURL(id)); if (!r.ok) throw 0; b = await r.blob(); } photos[id] = await asData(b); } catch { lost++; }
  }
  const name = `mama-recipes-${new Date().toISOString().slice(0, 10)}.json`, file = new File([JSON.stringify({ app: 'mama-recipes', v: 1, recipes: Object.fromEntries(mine.map(r => [r.id, r])), photos, fav })], name, { type: 'application/json' });
  const note = lost ? `جاهزة، لكن ${ar(lost)} من الصور لم نستطع إضافتها.` : 'النسخة جاهزة', give = async () => {
    if (navigator.canShare && navigator.canShare({ files: [file] })) { try { await navigator.share({ files: [file] }); return; } catch (e) { if (e.name === 'AbortError') return; } }
    const a = document.createElement('a'), url = URL.createObjectURL(file); a.href = url; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(url), 60000);
  };
  toast(note, 'احفظيها', give); // ضغطة جديدة، لأن الآيفون لا يفتح المشاركة بعد انتظار
}
async function readBackup(file) {
  let d = null; try { if (file.size < 80e6) d = cleanBackup(JSON.parse(await file.text())); } catch {}
  if (!d) return toast('هذا ليس ملف نسخة احتياطية من التطبيق.');
  let n = 0;
  for (const [id, v] of Object.entries(d.photos)) {
    if (await photoBlob(id)) continue;
    try { const blob = new Blob([Uint8Array.from(atob(v.split(',')[1]), c => c.charCodeAt(0))], { type: 'image/jpeg' }); mem[id] = { blob, url: URL.createObjectURL(blob) }; await (await caches.open('mama-photos')).put('/api/photo?id=' + id, new Response(blob, { headers: { 'content-type': 'image/jpeg' } })); if (!pendPics.includes(id)) pendPics.push(id); } catch {}
  }
  for (const r of d.recipes) { const old = over[r.id]; if (old && old.at >= r.at) continue; if (old) r.prev = strip(old); over[r.id] = r; if (!pend.includes(r.id)) pend.push(r.id); n++; }
  fav = [...new Set([...fav, ...d.fav])]; save('mama-fav', fav); save('mama-pend-pics', pendPics); save('mama-pend', pend);
  const ok = save('mama-data', over); rebuild(); sync(); route(true);
  toast(!ok ? 'ذاكرة الهاتف ممتلئة. لم تُحفظ كل الوصفات.' : n ? `استرجعنا: ${count(n)}` : 'كل ما في النسخة موجود عندك من قبل');
}

// ---------- عرض الصورة كاملة، مع التكبير وزر إغلاق واضح ----------
let zoom = 1;
function setZoom(z, px, py) {
  const box = $('shot'), img = box && box.firstElementChild; if (!img) return;
  const old = zoom, r = box.getBoundingClientRect(), x = px === undefined ? r.width / 2 : px - r.left, y = py === undefined ? r.height / 2 : py - r.top;
  zoom = Math.max(1, Math.min(6, z)); const k = zoom / old, left = (box.scrollLeft + x) * k - x, top = (box.scrollTop + y) * k - y;
  img.style.width = zoom * 100 + '%'; box.scrollLeft = left; box.scrollTop = top;
}
function openPhoto(r, i) {
  const v = $('viewer'), n = r.pages.length; zoom = 1;
  v.innerHTML = `<div class="bar"><button class="back" data-do="closephoto">${X}إغلاق</button><b>${n > 1 ? `صورة ${ar(i + 1)} من ${ar(n)}` : ''}</b></div>
  <div id="shot" dir="ltr"><img src="${photoURL(r.pages[i])}" alt="صورة ${esc(plain(r.title))}"></div>
  <div class="tools">${n > 1 ? `<button class="btn" data-do="photo" data-v="-1" ${i ? '' : 'disabled'}>السابقة</button>` : ''}<button class="btn" data-do="zoom" data-v="-" aria-label="تصغير">−</button><button class="btn" data-do="zoom" data-v="+" aria-label="تكبير">+</button>${n > 1 ? `<button class="btn" data-do="photo" data-v="1" ${i < n - 1 ? '' : 'disabled'}>التالية</button>` : ''}</div>`;
  v.hidden = false; document.body.classList.add('viewing');
  const box = $('shot'), img = box.firstElementChild; let pinch = null;
  img.onerror = () => { box.innerHTML = '<p class="empty">لم تظهر الصورة. تأكدي من الإنترنت ثم جرّبي من جديد.</p>'; };
  const far = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  box.ontouchstart = e => { if (e.touches.length === 2) pinch = [far(e.touches), zoom]; };
  box.addEventListener('touchmove', e => { if (pinch && e.touches.length === 2) { e.preventDefault(); setZoom(pinch[1] * far(e.touches) / pinch[0], (e.touches[0].clientX + e.touches[1].clientX) / 2, (e.touches[0].clientY + e.touches[1].clientY) / 2); } }, { passive: false });
  box.ontouchend = e => { if (e.touches.length < 2) pinch = null; };
  box.ondblclick = e => setZoom(zoom > 1 ? 1 : 2.5, e.clientX, e.clientY);
}
function closePhoto() { if ($('viewer').hidden) return; $('viewer').hidden = true; $('viewer').innerHTML = ''; document.body.classList.remove('viewing'); }

const setHave = a => { have = a; save('mama-have', have); route(true); };
const DO = {
  seen() { save('mama-seen', 1); if (location.hash !== '#guide') route(true); },
  jump(v) { const el = $(v); if (el) el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth', block: 'start' }); },
  filter(v, t) { const f = filters[filterKey()], a = f[t.dataset.k]; f[t.dataset.k] = a.includes(v) ? a.filter(x => x !== v) : [...a, v]; route(true); },
  unfilter(v) { Object.assign(filters[v], { cats: [], tags: [] }); route(true); },
  share() { const r = byId(location.hash.slice(3)); send(plain(r.title), shareText(r, scale[r.id] || 1)); },
  shareshop() { const a = shop.filter(s => !s.ok); if (!a.length) return toast('لا يوجد شيء باقٍ في القائمة'); send('قائمة التسوّق', ['قائمة التسوّق', ...a.map(s => '• ' + soft(s.t))].join('\n')); },
  paste() {
    const got = parseRecipe($('paste').value); if (!got.title && !got.parts.length) return toast('الصقي الوصفة أولاً');
    const d = draft, was = JSON.parse(JSON.stringify(d)), fresh = got.parts.map(p => ({ t: p.t, h: soft(p.h), text: p.x.map(soft).join('\n'), raw: [], rawH: '' }));
    if (!d.title) d.title = soft(got.title); d.parts = [...d.parts.filter(p => p.text.trim()), ...fresh]; if (!d.parts.length) d.parts = was.parts;
    keepDraft(); drawEditor(); toast('رتّبناها. راجعيها قبل الحفظ.', 'تراجع', () => { if (draft !== d) return; draft = was; keepDraft(); drawEditor(); });
  },
  zoom(v) { setZoom(v === '0' ? 1 : zoom * (v === '+' ? 1.5 : 1 / 1.5)); },
  photo(v) { const m = location.hash.match(/^#p-(\d+)-(.+)$/); history.replaceState(null, '', `#p-${+m[1] + +v}-${m[2]}`); trail[trail.length - 1] = now = location.hash; openPhoto(byId(m[2]), +m[1] + +v); },
  closephoto() { const m = location.hash.match(/^#p-(\d+)-(.+)$/); if (moves) history.back(); else location.replace('#r-' + m[2]); },
  plainlook() { const was = { ...prefs }, put = p => { for (const k in p) { prefs[k] = p[k]; save('mama-' + k, p[k]); } applyPrefs(); route(true); }; put({ color: 'berry', size: 21, look: '', paper: 'white', font: 'plex', bold: '' }); toast('رجع الشكل الأصلي', 'تراجع', () => put(was)); },
  backup() { makeBackup(); }, pickbackup() { $('backup').click(); },
  back() { const r = byId(location.hash.slice(3)); if (moves) history.back(); else location.hash = /^#k-/.test(location.hash) ? 'r-' + r.id : r ? 'c-' + r.cat : 'home-page'; },
  undo() { const f = undo; $('toast').innerHTML = ''; undo = null; f && f(); },
  stop(v) { timers.splice(v, 1); save('mama-timers', timers); $('timer').innerHTML = ''; tick(); stayAwake(); },
  fav(v, t) { const on = !fav.includes(v); fav = on ? [...fav, v] : fav.filter(x => x !== v); save('mama-fav', fav); t.setAttribute('aria-pressed', on); const s = t.querySelector('span'); if (s) s.textContent = on ? 'في المفضلة' : 'أضيفي للمفضلة'; },
  scale(v) { scale[location.hash.slice(3)] = +v; route(true); },
  unit(v) { unit = v; save('mama-unit', v); route(true); },
  convunit(v) { conv.u = v; reconv(); document.querySelectorAll('#units button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v)); },
  convfrac(v) { const el = document.querySelector('[data-conv=n]'); el.value = v ? el.value.replace(/[½¼¾⅓⅔]|\s/g, '').replace(/[.,٫،].*/, '') + v : ''; conv.n = el.value; reconv(); if (!v) el.focus(); },
  toshop() { const r = byId(location.hash.slice(3)), t = ticks[r.id]; let n = 0; toShop(r.parts.filter(p => p.t === 'i').flatMap(p => p.x).filter(x => !t.has(n++) && !/^~~/.test(x)).map(x => scaleLine(x, scale[r.id] || 1).replace(/[{}]/g, ''))); },
  next() { step++; route(true); scrollTo(0, 0); }, prev() { step--; route(true); scrollTo(0, 0); }, finish() { save('mama-step', null); DO.back(); },
  timer(v) { try { sound = sound || new AudioContext(); sound.resume(); } catch {} if (timers.length > 4) return toast('أوقفي مؤقتاً أولاً. يعمل خمسة معاً على الأكثر.'); timers.push({ end: Date.now() + v * 60000, label: `${plain(byId(location.hash.slice(3)).title)} · خطوة ${ar(step + 1)}` }); save('mama-timers', timers); $('timer').innerHTML = ''; tick(); stayAwake(); },
  have(v) { setHave([...have, v]); }, unhave(v) { setHave(have.filter(x => x !== v)); }, clearhave() { const old = have; setHave([]); toast('مُسحت المكونات', 'تراجع', () => setHave(old)); },
  buy(v) { toShop(v.split('|').map(ingName)); },
  swapto(v) { ask = { id: v, q: 'بديل ' + ingName(v) }; if (location.hash === '#swap-' + v) route(true); else location.hash = 'swap-' + v; scrollTo(0, 0); },
  bought() { shop = shop.filter(s => !s.ok); save('mama-shop', shop); route(true); }, clearshop() { const old = shop; shop = []; save('mama-shop', shop); route(true); toast('مُسحت القائمة', 'تراجع', () => { shop = old; save('mama-shop', shop); route(true); }); },
  pref(v, t) { const k = t.dataset.k; prefs[k] = k === 'size' ? +v : v; save('mama-' + k, prefs[k]); applyPrefs(); route(true); },
  restore(v) { store({ ...over[v], del: undefined }); route(true); toast('رجعت الوصفة'); },
  edit() { if (draft) { if (commit()) route(true); } else { $('toast').innerHTML = ''; draft = toDraft(byId(location.hash.slice(3))); route(true); scrollTo(0, 0); } },
  cat(v) { draft.cat = v; keepDraft(); drawEditor(); },
  part(v) { draft.parts.push({ t: v, h: KIND[v][0], text: '', raw: [], rawH: '' }); keepDraft(); drawEditor(); const a = document.querySelectorAll('textarea'); a[a.length - 1].focus(); },
  delpart(v) { const [p] = draft.parts.splice(v, 1), d = draft; keepDraft(); drawEditor(); if (p.text.trim()) toast('حُذف هذا الجزء', 'تراجع', () => { if (draft !== d) return; d.parts.splice(v, 0, p); keepDraft(); drawEditor(); }); },
  frac(v, t) { const a = document.querySelector(`textarea[data-i="${t.dataset.i}"]`); a.focus(); a.setRangeText(v, a.selectionStart, a.selectionEnd, 'end'); a.dispatchEvent(new Event('input', { bubbles: true })); },
  checked(v) { draft.check.splice(v, 1); drawEditor(); },
  pick() { $('file').click(); }, delshot(v) { draft.pages.splice(v, 1); keepDraft(); drawEditor(); },
  save() { const was = draft, rec = commit(); if (!rec) return; if (was.isNew) { location.replace('#r-' + was.id); } else route(true); scrollTo(0, 0); },
  cancel() { const d = draft; if (d.isNew) { localStorage.removeItem('mama-draft'); draft = null; route(true); scrollTo(0, 0); if (d.title || d.pages.length || d.parts.some(p => p.text)) toast('مُسحت الوصفة', 'تراجع', () => { save('mama-draft', d); draft = d; if (location.hash === '#add') route(true); else { draft = null; location.hash = 'add'; } }); } else { const changed = sig(fromDraft(d)) !== sig(byId(d.id)); draft = null; route(true); scrollTo(0, 0); if (changed) toast('أُلغيت التعديلات', 'تراجع', () => { if (location.hash === '#r-' + d.id) { draft = d; route(true); } }); } },
  previous() { const r = over[draft.id], p = r.prev || RECIPES.find(b => b.id === r.id); if (!p) return toast('لا توجد نسخة سابقة'); draft = null; store({ ...p, del: undefined }); route(true); scrollTo(0, 0); toast('رجعت النسخة السابقة', 'تراجع', () => { store(r); route(true); }); },
  delete() { const r = byId(draft.id); draft = null; store({ ...r, del: true }); location.replace('#c-' + r.cat); toast('حُذفت الوصفة', 'تراجع', () => { store(r); location.hash = 'r-' + r.id; }); },
};
document.addEventListener('click', e => {
  const t = e.target.closest('[data-do],[data-tab=home]'); if (!t || t.disabled) return;
  if (t.dataset.tab) { $('q').value = ''; scrolls['#home-page'] = 0; if (!$('home').hidden) { home(); scrollTo(0, 0); } return; }
  DO[t.dataset.do](t.dataset.v, t);
});
document.addEventListener('submit', e => {
  e.preventDefault(); const f = e.target.dataset.form, el = e.target.elements.t, v = el.value.trim(); if (!v) return;
  if (f === 'have') { const add = parseHave(v).filter(i => !have.includes(i) && !ALWAYS.has(i)); setHave([...have, ...add]); document.querySelector('[data-form=have] input').focus({ preventScroll: true }); }
  else if (f === 'shop') { shop.push(...v.split(/[،,\n]/).map(s => s.trim()).filter(Boolean).map(t => ({ t: hard(t) }))); save('mama-shop', shop); route(true); document.querySelector('[data-form=shop] input').focus({ preventScroll: true }); }
  else { ask = { id: location.hash.slice(6), q: v }; el.blur(); route(true); }
});
document.addEventListener('input', e => {
  const t = e.target;
  if (t.id === 'paste') grow(t);
  if (t.dataset.conv) { conv[t.dataset.conv] = t.value; reconv(); }
  if (t.dataset.f && draft) { const o = t.dataset.i === undefined ? draft : draft.parts[t.dataset.i]; o[t.dataset.f] = t.value; if (t.tagName === 'TEXTAREA') grow(t); keepDraft(); }
});
document.addEventListener('change', e => {
  const t = e.target;
  if (t.id === 'file') { addPhotos([...t.files]); t.value = ''; }
  else if (t.id === 'backup') { const f = t.files[0]; t.value = ''; if (f) readBackup(f); }
  else if (t.dataset.sort) { filters[t.dataset.sort].sort = t.value; route(true); }
  else if (t.dataset.tick) { const s = ticks[location.hash.slice(3)]; s[t.checked ? 'add' : 'delete'](+t.dataset.tick); }
  else if (t.dataset.shop) { shop[t.dataset.shop].ok = t.checked; save('mama-shop', shop); if ($('left')) $('left').textContent = leftText(); }
});
document.addEventListener('toggle', e => { const k = e.target.dataset && e.target.dataset.sift; if (k && filters[k]) filters[k].open = e.target.open; }, true);
addEventListener('keydown', e => { if (e.key === 'Escape' && !$('viewer').hidden) DO.closephoto(); });
addEventListener('online', sync);
document.addEventListener('visibilitychange', () => { if (document.hidden) return; sync(); tick(); stayAwake(); });
// لا يضيع التعديل إذا أُغلق التطبيق قبل الحفظ
addEventListener('pagehide', () => { if (draft && !draft.isNew) commit(); });

rebuild(); route(); tick(); stayAwake(); sync(); window.mamaReady = true;
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});
if ('serviceWorker' in navigator && window.isSecureContext) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
  // صور الدفتر والوصفات تُحفظ بهدوء بعد فتح التطبيق، حتى تظهر بدون إنترنت
  navigator.serviceWorker.ready.then(() => setTimeout(async () => {
    if (navigator.connection && navigator.connection.saveData) return;
    try {
      const fonts = (await (await fetch('fonts.css')).text()).match(/fonts\/[\w-]+\.woff2/g) || [], photos = [...new Set(BOOK.flatMap(r => r.pages || []))].filter(id => !mem[id]).map(photoURL);
      for (const u of [...fonts, ...photos]) if (!await caches.match(new URL(u, location.href).href)) await fetch(u);
    } catch {} // نكمل في المرة القادمة
  }, 6000)).catch(() => {});
}
}
