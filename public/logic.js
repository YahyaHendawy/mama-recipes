// حسابات بلا واجهة: توحيد الحروف، المكونات، مضاعفة المقادير، البدائل، المؤقت
const DIG = '٠١٢٣٤٥٦٧٨٩';
const ar = n => String(n).replace(/\d/g, d => DIG[d]);
const plain = s => s.replace(/[{}~]/g, '');
// حتى لا يؤثر اختلاف الإملاء على البحث
const norm = s => plain(s).toLowerCase().replace(/[\u064B-\u065F\u0670\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/ڤ/g, 'ف').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/[٠-٩]/g, d => DIG.indexOf(d)).replace(/\s+/g, ' ').trim();
const same = s => s.replace(/شو?كو?لا(ته|تا|ه)?/g, 'شوكلا').replace(/دقيق(?!ه|ت)/g, 'طحين').replace(/زبده/g, 'زبد').replace(/صلصه/g, 'صوص').replace(/براوينز|براونيز/g, 'براوني').replace(/كعكه?/g, 'كيكه').replace(/بي?ا?كي?نج/g, 'بكنج');

const AZ = 'ء-يa-z';
const FIND = ING.map(([id, , p]) => [id, new RegExp(`(?<![${AZ}])(?:و|ف)?(?:ال|بال|لل|ب|ل|كال)?(?:${p})(?![${AZ}])`, 'g')]);
const ingName = id => (ING.find(i => i[0] === id) || [0, id.replace(/^x:/, '')])[1];
const prep = s => norm(s).replace(/شو?كو?لا(ته|تا|ه)?/g, 'شوكلا');
function findIngredients(text) {
  let t = prep(text); const out = [];
  for (const [id, re] of FIND) t = t.replace(re, (m, ...a) => { const pos = a.find(x => typeof x === 'number'); if (!out.some(o => o.id === id)) out.push({ id, pos }); return '#'.repeat(m.length); });
  return { found: out.sort((a, b) => a.pos - b.pos), rest: t };
}
// ما يبقى بعد حذف الأرقام ووحدات القياس، لمكونات لا نعرفها
const UNITS = /(?<![ء-ي])(كوب|كوبان|كوبين|اكواب|كاسه?|ملعقه|ملاعق|كبيره?|صغيره?|طعام|شاي|م|ص|ك|غ|غم|غرام|جرام|كيلو|كغ|مل|لتر|حبه|حبات|حبتان|علبه|باكيت|كيس|رشه|قليل|نصف|ربع|ثلث|من|مع|حسب|الرغبه|طازج|طازه|مفروم|مقطع|ناعم|عصير|برش|مبشور|قشرها?|باقه|فصوص?|قطع|قطعه)(?![ء-ي])/g;
const leftover = t => t.replace(/#+/g, ' ').replace(/[\d.,،٫\[\]\/()"«»:+\-ـ]/g, ' ').replace(UNITS, ' ').replace(/\s+/g, ' ').trim().split(' ').filter(w => w.length > 2).slice(0, 2).join(' ');

// مكونات الوصفة: كل عنصر قائمة يكفي واحد منها («جوز أو بندق»)
function needs(r) {
  const out = [], add = g => { if (g.length && !g.some(x => ALWAYS.has(x)) && !out.some(o => o.join() === g.join())) out.push(g); };
  for (const p of r.parts) {
    if (/^(أو|ممكن|اختياري|للتزيين)/.test(p.h || '')) continue;
    const list = p.t === 'i' ? p.x : p.t === 's' ? p.x.filter(x => /^(علبه|باكيت) /.test(norm(x))) : [];
    for (const line of list) {
      if (/^~~.*~~$/.test(line) || /للزينة|للتزيين|اختياري|حسب الرغبة/.test(line)) continue;
      for (const seg of line.split(/\s\+\s|\+/)) {
        const { found, rest } = findIngredients(seg), ids = found.map(f => f.id);
        if (!ids.length) { const x = leftover(rest); if (x) add(['x:' + x]); }
        else if (/(?<![ء-ي])او(?![ء-ي])/.test(norm(seg))) add([...new Set(ids)]);
        else ids.forEach(i => add([i]));
      }
    }
  }
  for (const id of (RECIPES.find(b => b.id === r.id) || {}).also || []) add([id]);
  return out.filter(g => g.length === 1 || !out.some(o => o.length === 1 && g.includes(o[0]))); // واحد منها مطلوب أصلاً
}
const has = (have, id) => have.includes(id) || (id.startsWith('x:') && have.some(h => h.startsWith('x:') && (h.includes(id.slice(2)) || id.includes(h.slice(2)))));
const needCache = new WeakMap();
const needOf = r => { if (!needCache.has(r)) needCache.set(r, needs(r)); return needCache.get(r); };
const missing = (r, have) => needOf(r).filter(g => !g.some(id => has(have, id)));
function parseHave(text) {
  const out = [];
  for (const piece of text.split(/[،,؛;\n+]+/)) {
    const { found, rest } = findIngredients(piece);
    if (found.length) out.push(...found.map(f => f.id)); else { const x = leftover(rest); if (x) out.push('x:' + x); }
  }
  return [...new Set(out)];
}

// مضاعفة المقادير: السطر الذي يبدأ برقم تتغير أرقامه، وغيره نضع قبله «٢ ×»
const NICE = [[0, ''], [1 / 16, '[1/16]'], [1 / 8, '[1/8]'], [1 / 6, '[1/6]'], [1 / 4, '[1/4]'], [1 / 3, '[1/3]'], [3 / 8, '[3/8]'], [1 / 2, '[1/2]'], [5 / 8, '[5/8]'], [2 / 3, '[2/3]'], [3 / 4, '[3/4]'], [7 / 8, '[7/8]'], [1, '']];
function niceNumber(n) {
  if (n >= 20) return ar(Math.round(n));
  let w = Math.floor(n + 1e-9); const best = NICE.reduce((a, b) => Math.abs(b[0] - (n - w)) < Math.abs(a[0] - (n - w)) ? b : a);
  if (best[0] === 1) w++;
  return (w ? ar(w) : '') + best[1] || ar(0);
}
function scaleLine(line, k) {
  if (k === 1 || /^~~/.test(line)) return line;
  const times = k === .5 ? 'نصف ' : ar(k) + ' × ';
  return line.replace(/كوبان|كوبين/g, '٢ كوب').replace(/بيضتان|بيضتين/g, '٢ بيضة').split(/(\s*\+\s*)/).map((seg, i) => {
    if (i % 2 || !seg.trim()) return seg;
    if (!/^[({\s]*[٠-٩\d\[]/.test(seg)) return times + seg;
    return seg.replace(/([٠-٩]+)(?:٫([٠-٩]+))?(\[(\d)\/(\d+)\])?|\[(\d)\/(\d+)\]/g, (m, w, dec, mix, a, b, c, d) => {
      const num = s => +[...s].map(x => DIG.indexOf(x)).join('');
      const v = w ? num(w) + (dec ? num(dec) / 10 ** dec.length : 0) + (mix ? a / b : 0) : c / d;
      return niceNumber(v * k);
    }).replace(/\(كوب\)/g, `(${times}كوب)`);
  }).join('');
}

// الكسور في صندوق الكتابة: ½ بدل [1/2]
const FR = { '1/2': '½', '1/4': '¼', '3/4': '¾', '1/3': '⅓', '2/3': '⅔', '1/8': '⅛', '3/8': '⅜', '5/8': '⅝', '7/8': '⅞', '1/6': '⅙' };
const soft = s => s.replace(/\[(\d\/\d+)\]/g, (m, f) => FR[f] || f).replace(/[{}]/g, '');
const hard = s => s.replace(/[½¼¾⅓⅔⅛⅜⅝⅞⅙]/g, c => `[${Object.keys(FR).find(k => FR[k] === c)}]`)
  .replace(/(?<![\d٠-٩\/\[])([\d٠-٩])\s?\/\s?([\d٠-٩])(?![\d٠-٩\/\]])/g, (_, a, b) => `[${norm(a)}/${norm(b)}]`)
  .replace(/\[\d\/\d\]|(\d+)\.(\d+)|\d+/g, (m, a, b) => m[0] === '[' ? m : a ? `${ar(a)}٫${ar(b)}` : ar(m));

// الوقت المكتوب في الخطوة بالدقائق
function minutesIn(s) {
  const t = norm(s).replace(/\[(\d)\/(\d)\]/g, (_, a, b) => a / b).replace(/٫/g, '.');
  let m;
  if (m = t.match(/(\d+(?:\.\d+)?)\s*(?:ـ|-|الي|او)?\s*(?:\d+\s*)?(?:دقيقه|دقايق|د\.|د(?![ء-ي]))/)) return +m[1];
  if (/دقيقتين|دقيقتان/.test(t)) return 2;
  if (/نصف ساعه/.test(t)) return 30;
  if (/ربع ساعه/.test(t)) return 15;
  if (m = t.match(/(\d+(?:\.\d+)?)?\s*ساع(ه|ات|تين|تان)(?: و(نصف|ربع))?/)) return ((m[1] ? +m[1] : /تين|تان/.test(m[2]) ? 2 : 1) + (m[3] === 'نصف' ? .5 : m[3] === 'ربع' ? .25 : 0)) * 60;
  return 0;
}

// سؤال عن بديل: أي مكوّن نريد استبداله، وبماذا
function answerSub(q) {
  const t = prep(q), ids = findIngredients(q).found; if (!ids.length) return null;
  let from = ids[0], to = ids[1];
  const swap = t.search(/استبد|ابدل|بدلت|نبدل|replace|substitute/), instead = t.search(/(?<!است)(بدل|بدال|عوض|مكان|بديل|instead)/);
  const at = swap >= 0 ? swap : instead;
  if (at >= 0) { from = ids.find(i => i.pos > at) || ids[0]; to = ids.find(i => i !== from); }
  const s = SUBS[from.id];
  return { from: from.id, to: to && to.id, entry: s || null, match: s && to ? s[1].find(o => o[0] === to.id) || null : null };
}

// ---------- تحويل الأكواب والملاعق والغرامات ----------
const ML = { cup: 240, tbsp: 15, tsp: 5, ml: 1, l: 1000 }, GR = { g: 1, kg: 1000, oz: 28.35 };
const toMl = (n, u, id) => ML[u] ? n * ML[u] : CUP_G[id] ? n * GR[u] / CUP_G[id] * 240 : null;
const toG = (n, u, id) => GR[u] ? n * GR[u] : CUP_G[id] ? n * ML[u] / 240 * CUP_G[id] : null;
const WORDS = { cup: ['كوب', 'كوبان', 'أكواب', 'كوب'], tbsp: ['ملعقة كبيرة', 'ملعقتان كبيرتان', 'ملاعق كبيرة', 'ملعقة كبيرة'], tsp: ['ملعقة صغيرة', 'ملعقتان صغيرتان', 'ملاعق صغيرة', 'ملعقة صغيرة'] };
function amount(n, u) {
  const w = WORDS[u], near = Math.round(n);
  if (Math.abs(n - near) < .01) return near === 1 ? w[0] : near === 2 ? w[1] : `${ar(near)} ${near < 11 ? w[2] : w[3]}`;
  return niceNumber(n) + ' ' + w[3];
}
const grams = n => { const v = n >= 100 ? Math.round(n / 5) * 5 : n >= 10 ? Math.round(n) : Math.max(.5, Math.round(n * 2) / 2); return ar(v).replace('.', '٫'); };
// أقرب قياس يمكن كيله فعلاً بالأكواب والملاعق
function spoons(ml) {
  if (ml < 13) { const t = Math.max(.125, ml < 1 ? Math.round(ml / 5 * 8) / 8 : Math.round(ml / 5 * 4) / 4); return amount(t, 'tsp'); }
  if (ml < 56) return amount(Math.round(ml / 15 * 2) / 2, 'tbsp');
  const c = ml / 240, whole = Math.floor(c + .02), cuts = [0, 1 / 4, 1 / 3, 1 / 2, 2 / 3, 3 / 4, 1];
  const best = cuts.reduce((a, b) => Math.abs(whole + b - c) < Math.abs(whole + a - c) ? b : a);
  if (Math.abs(whole + best - c) * 240 <= Math.max(4, ml * .045)) return amount(whole + best, 'cup');
  const low = cuts.filter(x => whole + x <= c).pop(), rest = Math.round((c - whole - low) * 16 * 2) / 2;
  return rest ? `${amount(whole + low, 'cup')} + ${amount(rest, 'tbsp')}` : amount(whole + low, 'cup');
}
function parseNum(text) {
  const t = norm(hard(String(text).replace(/(\d|[٠-٩])[,،](?=\d|[٠-٩])/g, '$1.'))).replace(/٫/g, '.').replace(/\s/g, ''), m = t.match(/^(\d+(?:\.\d+)?)?(?:\[(\d)\/(\d)\])?$/);
  const n = m && t && (m[3] !== '0') ? +(m[1] || 0) + (m[2] ? m[2] / m[3] : 0) : 0;
  return n > 0 && n <= 100000 ? n : 0;
}
const PART = { 'نصف': .5, 'ربع': .25, 'ثلث': 1 / 3, 'ثلثين': 2 / 3, 'ثلثا': 2 / 3 };
const QTY = new RegExp('(?<![ء-ي\\d.٫\\]])و?(?:(\\d+(?:[.٫]\\d+)?)?\\s*(?:\\[(\\d)/(\\d)\\])?|(نصف|ربع|ثلثين|ثلثا|ثلث))\\s*(?:'
  + '(كوبان|كوبين|كوب|اكواب)|((?:ملعقتان|ملعقتين|ملعقه|ملاعق|م)\\.?\\s*(?:كبيرتان|كبيرتين|كبيره|طعام|ك))|((?:ملعقتان|ملعقتين|ملعقه|ملاعق|م)\\.?\\s*(?:صغيرتان|صغيرتين|صغيره|شاي|ص))|(غرام|جرام|غم|غ|جم)|(كيلو(?:غرام)?|كغم?)|(مل)|(لتر|ليتر))(?![ء-ي])(?:\\s+و\\s?(نصف|ربع|ثلث))?', 'g');
const KINDS = ['cup', 'tbsp', 'tsp', 'g', 'kg', 'ml', 'l'];
// ما يعادل سطر المقادير: to = "g" غرام، "cup" أكواب وملاعق. لا نخمّن: إن لم يكن السطر واضحاً لا نكتب شيئاً.
function convertLine(line, k, to) {
  if (!to || /^~~/.test(line)) return '';
  const out = [], segs = line.split('+'), name = id => segs.length > 1 && id ? ' ' + ingName(id) : '';
  for (const seg of segs) {
    const t = norm(seg).replace(/\[(\d)\/(\d)\]\s*و\s*(\d+)(?=\s)/g, '$3[$1/$2]'); if (/(?<![ء-ي])الا(?![ء-ي])/.test(t)) continue;
    const all = [...t.matchAll(QTY)]; if (all.length !== 1) continue;
    const m = all[0], u = KINDS[m.slice(5, 12).findIndex(Boolean)], weighed = !['cup', 'tbsp', 'tsp'].includes(u);
    if (weighed === (to === 'g') || /\d\s*[-ـ]\s*$/.test(t.slice(0, m.index))) continue;
    const found = findIngredients(seg).found[0], id = found && found.id;
    let n = m[4] ? PART[m[4]] : m[1] || m[2] ? +(m[1] || '0').replace('٫', '.') + (m[2] ? m[2] / m[3] : 0) : /تان|تين|كوبان|كوبين/.test(m[0]) ? 2 : 1;
    n = (n + (m[12] ? PART[m[12]] : 0)) * k;
    if (to === 'g') { if (LIQUID.has(id)) out.push(grams(toMl(n, u)) + ' مل' + name(id)); else if (CUP_G[id]) out.push(grams(toG(n, u, id)) + ' غ' + name(id)); }
    else { const ml = toMl(n, u, id); if (ml) out.push(spoons(ml) + name(id)); }
  }
  return out.join(' + ');
}
// «م.» وحدها لا تبيّن إن كانت الملعقة كبيرة أو صغيرة
const vagueSpoon = line => !/^~~/.test(line) && /(?<![ء-ي])م\.?(?!\s*\.?\s*(ك|ص|طعام|شاي|كبيره|صغيره)(?![ء-ي]))(?![ء-ي])/.test(norm(line));

// ---------- الحلال ----------
// 'no': لا يجوز. 'check': يعتمد على المصدر. لا نحذف شيئاً، فقط ننبّه ونقترح البديل.
function halalNotes(r) {
  const out = [], seen = new Set();
  for (const text of [r.title, r.sub || '', ...r.parts.flatMap(p => [p.h || '', ...p.x])]) {
    if (/^~~.*~~$/.test(text)) continue;
    const t = prep(text).replace(/root beer|ginger beer|خل (ال)?(نبيذ|عنب)|(red |white )?wine vinegar/g, ' ');
    if (/(?<![ء-ي])(حلال|بدون كحول|بلا كحول|خال(ي|يه)? من (ال)?كحول|نباتي)(?![ء-ي])|halal|alcohol.?free|non.?alcoholic|vegan/.test(t)) continue;
    for (const { id } of findIngredients(t).found) if (HALAL[id] && !seen.has(id)) { seen.add(id); out.push({ id, level: HALAL[id][0], why: HALAL[id][1] }); }
  }
  return out.sort((a, b) => (a.level === 'check') - (b.level === 'check'));
}

// ---------- التصفية والترتيب ----------
const allText = r => r.parts.flatMap(p => [p.h || '', ...p.x]).filter(x => !/^~~/.test(x)).join('\n');
const factCache = new WeakMap();
function facts(r) {
  if (factCache.has(r)) return factCache.get(r);
  const t = norm(allText(r)), ids = new Set(findIngredients(allText(r)).found.map(f => f.id)), written = r.parts.some(p => p.t === 'i'), steps = r.parts.some(p => p.t === 's');
  const f = { egg: ids.has('egg'), nuts: ['walnut', 'hazelnut', 'almond', 'pistachio'].some(i => ids.has(i)) || /مكسرات|(?<![ء-ي])جوزه(?! (ال)?طيب|[ء-ي])|كاجو|فول سوداني/.test(t), oven: /فرن|تخبز|يخبز|نخبز|oven|bake/.test(t), written, steps, few: needs(r).length };
  factCache.set(r, f); return f;
}
const TAGS = {
  fav: ['المفضلة', (r, x) => x.fav.includes(r.id)],
  ready: ['عندي مكوناتها', (r, x) => x.have.length > 0 && needOf(r).length > 0 && !missing(r, x.have).length],
  few: ['٨ مكونات أو أقل', r => facts(r).written && facts(r).few <= 8],
  noegg: ['بلا بيض', r => facts(r).written && !facts(r).egg],
  nonuts: ['بلا مكسرات', r => facts(r).written && !facts(r).nuts],
  nooven: ['بلا فرن', r => facts(r).steps && !facts(r).oven],
  photo: ['فيها صورة', r => (r.pages || []).length > 0],
  check: ['تحتاج تأكيداً', r => (r.check || []).length > 0],
};
const SORTS = { book: 'ترتيب الدفتر', name: 'الاسم', recent: 'آخر ما فتحتِ', added: 'الأحدث إضافة أو تعديلاً', few: 'الأقل مكونات', near: 'الأقرب لما عندي' };
// الأقسام: أي واحد منها يكفي. الصفات: كلها مطلوبة.
const passes = (r, f, x) => (!f.cats.length || f.cats.includes(r.cat)) && f.tags.every(t => TAGS[t][1](r, x));
function sortRecipes(a, by, x) {
  const at = r => { const i = x.recent.indexOf(r.id); return i < 0 ? 1e6 : i; };
  const few = r => facts(r).written ? facts(r).few : 1e6, near = r => facts(r).written ? missing(r, x.have).length : 1e6;
  const how = { name: (p, q) => plain(p.title).localeCompare(plain(q.title), 'ar'), recent: (p, q) => at(p) - at(q), added: (p, q) => (q.at || 0) - (p.at || 0), few: (p, q) => few(p) - few(q), near: (p, q) => near(p) - near(q) }[by];
  return how ? [...a].sort(how) : a;
}

// ---------- وصفة ملصوقة كاملة ----------
// نرتّب الأسطر تحت «المقادير» و«الطريقة» فقط. لا نغيّر أي كلمة أو رقم.
const HEAD_I = /^(ال)?(مقادير|مكونات)|^ingredients/, HEAD_S = /^(ال)?طريقه|^(ال)?خطوات|^(ال)?تحضير|^كيفيه|^(method|directions|instructions|steps)/, HEAD_N = /^(ال)?(ملاحظه|ملاحظات)|^notes?/;
function parseRecipe(text) {
  const lines = String(text).replace(/\r/g, '').replace(/[*_]{1,2}(?=\S)|(?<=\S)[*_]{1,2}/g, '').split('\n').map(s => s.replace(/^[\s•▪◦●·\-–—✓✔☑️]+/u, '').trim()).filter(Boolean);
  const isAmount = s => { const t = norm(hard(s)); return s.length < 70 && (/^(\d|\[)/.test(t) && !/^\d+\s*[.)\-]\s/.test(t) || /^(نصف|ربع|ثلث|كوب|كوبان|كوبين|ملعقه|ملعقتان|ملعقتين|م\.|رشه|علبه|باكيت|بيضه|بيضتان|بيضتين|حبه|قليل|كيلو|cup|pinch)(?![ء-يa-z])/.test(t)); };
  let title = '', mode = '', part = null; const parts = [];
  const open = (t, h) => { part = { t, h, x: [] }; parts.push(part); mode = t; };
  for (const raw of lines) {
    const bare = raw.replace(/\s*[:：]\s*$/, ''), n = norm(bare), cut = raw.match(/^([^:：]{2,40})[:：]\s*(.+)$/), first = cut ? norm(cut[1]) : n;
    const kind = HEAD_I.test(first) ? 'i' : HEAD_S.test(first) ? 's' : HEAD_N.test(first) ? 'n' : '';
    if (kind && (cut || bare.length < 40)) { open(kind, cut ? cut[1].trim() : bare); if (cut) part.x.push(cut[2]); continue; }
    if (!title && !parts.length && !isAmount(raw)) { title = bare; continue; }
    if (/[:：]$/.test(raw) && bare.length < 40 && mode) { open(mode, bare); continue; }
    if (!part) open(isAmount(raw) ? 'i' : 's', isAmount(raw) ? 'المقادير' : 'الطريقة');
    else if (parts.length === 1 && part.t === 'i' && part.h === 'المقادير' && !isAmount(raw) && raw.length > 45) open('s', 'الطريقة');
    part.x.push(mode === 's' ? raw.replace(/^(\d+|[٠-٩]+)\s*[.)\-]\s*/, '') : raw);
  }
  return { title, parts: parts.filter(p => p.x.length) };
}

// نص الوصفة للإرسال في واتساب
function shareText(r, k = 1) {
  const clean = s => soft(s).replace(/~~.+?~~/g, '').trim();
  return [plain(r.title), ...(k === 1 ? [] : [k === .5 ? '(نصف الكمية)' : `(${ar(k)} أضعاف الكمية)`]), ...r.parts.flatMap(p => ['', ...(p.h ? [clean(p.h) + ':'] : []), ...p.x.map(x => clean(p.t === 'i' ? scaleLine(x, k) : x)).filter(Boolean).map((x, i) => p.t === 's' ? `${ar(i + 1)}. ${x}` : p.t === 'i' ? '• ' + x : x)])].join('\n');
}

// نسخة احتياطية: لا نقبل إلا وصفات بالشكل الصحيح
const okId = s => typeof s === 'string' && /^[a-z0-9-]{3,60}$/.test(s);
function cleanBackup(d) {
  if (!d || d.app !== 'mama-recipes' || !d.recipes || typeof d.recipes !== 'object') return null;
  const str = (v, n) => typeof v === 'string' ? v.slice(0, n) : '', arr = (v, n = 200) => Array.isArray(v) ? v.slice(0, n).map(x => str(x, 2000)).filter(Boolean) : [];
  const recipes = Object.values(d.recipes).filter(r => r && okId(r.id) && CATEGORIES.some(c => c.id === r.cat) && str(r.title, 200).trim()).map(r => ({
    id: r.id, cat: r.cat, title: str(r.title, 200).trim(), sub: str(r.sub, 300), keys: str(r.keys, 500), pages: arr(r.pages, 20).filter(okId), check: arr(r.check, 40), at: Math.min(Number(r.at) || 1, Date.now()), ...(r.del ? { del: true } : {}),
    parts: (Array.isArray(r.parts) ? r.parts : []).slice(0, 40).filter(p => p && ['i', 's', 'n'].includes(p.t)).map(p => ({ t: p.t, h: str(p.h, 200), x: arr(p.x) })),
  }));
  const photos = Object.fromEntries(Object.entries(d.photos || {}).filter(([id, v]) => /^u-[a-z0-9-]{8,40}$/.test(id) && typeof v === 'string' && v.startsWith('data:image/jpeg;base64,')));
  return { recipes, photos, fav: arr(d.fav).filter(okId) };
}
