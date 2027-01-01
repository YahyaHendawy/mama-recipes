import test from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { readFileSync, existsSync } from 'node:fs';

const names = ['recipes', 'kitchen', 'logic'];
const code = names.map(f => readFileSync(new URL(`../public/${f}.js`, import.meta.url), 'utf8')).join('\n');
const box = vm.createContext({});
vm.runInContext(code + ';globalThis.X={RECIPES,CATEGORIES,ING,SUBS,HALAL,CUP_G,TAGS,SORTS,needs,missing,scaleLine,minutesIn,convertLine,halalNotes,facts,passes,sortRecipes,parseRecipe,shareText,cleanBackup,answerSub,soft,hard,parseHave}', box);
const X = box.X, plain = v => JSON.parse(JSON.stringify(v)), rec = (...x) => ({ id: 'test-1', cat: 'cooking', title: 'تجربة', parts: [{ t: 'i', h: 'المقادير', x }] });
const levels = r => plain(X.halalNotes(r)).map(n => n.id + ':' + n.level);

test('every notebook recipe is complete and its photos exist', () => {
  for (const r of X.RECIPES) {
    assert.ok(X.CATEGORIES.some(c => c.id === r.cat), r.id);
    for (const p of r.pages) assert.ok(existsSync(new URL(`../public/pages/${p}.jpg`, import.meta.url)), p);
  }
});
test('substitutes only point at ingredients that exist', () => {
  const ids = new Set(X.ING.map(i => i[0]));
  for (const [k, s] of Object.entries(X.SUBS)) { assert.ok(ids.has(k), k); for (const o of s[1]) assert.ok(!o[0] || ids.has(o[0]), `${k} -> ${o[0]}`); }
  for (const k of Object.keys(X.HALAL)) assert.ok(X.SUBS[k], `no halal swap for ${k}`);
});
test('no notebook recipe gets a false halal warning', () => { for (const r of X.RECIPES) assert.deepEqual(levels(r), [], r.id); });
test('halal warnings', () => {
  assert.deepEqual(levels(rec('نصف كوب نبيذ أحمر')), ['wine:no']);
  assert.deepEqual(levels(rec('٢٠٠ غ لحم خنزير')), ['pork:no']);
  assert.deepEqual(levels(rec('2 tbsp dark rum', '6 slices bacon')), ['spirits:no', 'bacon:check']);
  assert.deepEqual(levels(rec('ملعقة جيلاتين')), ['gelatin:check']);
});
test('halal: things that only look alike are left alone', () => {
  for (const x of ['ملعقة كبيرة خميرة البيرة', 'ملعقة خميرة', 'ملعقة خل نبيذ', 'red wine vinegar', 'جيلاتين حلال', 'عصير عنب بلا كحول', 'فلفل رومي', 'ginger beer', 'كرم', '~~نبيذ~~', 'حتى تتخمر', 'ملاحظة هامة', 'graham crackers']) assert.deepEqual(levels(rec(x)), [], x);
});
test('scaling keeps fractions and never turns an amount into zero', () => {
  assert.equal(X.scaleLine('[1/2] كوب سكر', 2), '١ كوب سكر');
  assert.equal(X.scaleLine('٢٫٥ كوب طحين', .5), '١[1/4] كوب طحين');
  assert.equal(X.scaleLine('[1/8] م. ص ملح', .5), '[1/16] م. ص ملح');
});
test('times and conversions', () => {
  assert.equal(X.minutesIn('تترك لمدة ساعة ونصف'), 90); assert.equal(X.minutesIn('٣٠ ـ ٤٥ دقيقة'), 30);
  assert.equal(X.convertLine('٢ كوب طحين', 1, 'g'), '٢٥٠ غ');
});
test('filters: sections are "any", qualities are "all"', () => {
  const ctx = { fav: ['lemon-cake', 'milk-cake'], have: [], recent: [] }, ids = f => X.RECIPES.filter(r => X.passes(r, { cats: [], tags: [], ...f }, ctx)).map(r => r.id);
  assert.equal(ids({}).length, 12);
  assert.deepEqual(plain(ids({ cats: ['sweets', 'pastries'] })), ['chocolate-tart', 'cinnamon-rolls']);
  assert.deepEqual(plain(ids({ tags: ['fav', 'nonuts'] })), ['lemon-cake']); // milk cake is topped with pistachio
  assert.deepEqual(plain(ids({ tags: ['noegg'] })), ['chocolate-sauce']);
  assert.ok(ids({ tags: ['nooven'] }).includes('chocolate-sauce'));
});
test('a recipe with only a photo is never called egg-free', () => {
  const r = { id: 'n-1', cat: 'cakes', title: 'صورة', pages: ['u-12345678'], parts: [] };
  for (const t of ['noegg', 'nonuts', 'nooven', 'few']) assert.equal(X.TAGS[t][1](r, {}), false, t);
});
test('sorting does not change the list it was given', () => {
  const before = X.RECIPES.map(r => r.id);
  for (const s of Object.keys(X.SORTS)) assert.equal(X.sortRecipes(X.RECIPES, s, { fav: [], have: ['egg'], recent: ['milk-cake'] }).length, 12);
  assert.equal(X.sortRecipes(X.RECIPES, 'recent', { recent: ['milk-cake'], have: [] })[0].id, 'milk-cake');
  assert.deepEqual(X.RECIPES.map(r => r.id), before);
});
test('pasting a recipe with headings', () => {
  const r = plain(X.parseRecipe('*كيكة التمر*\n\nالمقادير:\n- ٢ كوب طحين\n- كوب تمر\n\nالطريقة:\n1. نخلط المكونات\n2) نخبزها ٣٠ دقيقة\nملاحظة: تقدم باردة'));
  assert.equal(r.title, 'كيكة التمر');
  assert.deepEqual(r.parts.map(p => [p.t, p.x]), [['i', ['٢ كوب طحين', 'كوب تمر']], ['s', ['نخلط المكونات', 'نخبزها ٣٠ دقيقة']], ['n', ['تقدم باردة']]]);
});
test('pasting without headings, in English, and nothing', () => {
  assert.deepEqual(plain(X.parseRecipe('شوربة عدس\n٢ كوب عدس\nبصلة\nنغسل العدس جيداً ثم نضعه في القدر مع البصل والماء ونتركه حتى ينضج')).parts.map(p => [p.t, p.x.length]), [['i', 2], ['s', 1]]);
  assert.deepEqual(plain(X.parseRecipe('Pancakes\nIngredients\n2 cups flour\n1 egg\nMethod\n1. Mix')).parts.map(p => p.t), ['i', 's']);
  assert.deepEqual(plain(X.parseRecipe('  \n ')), { title: '', parts: [] });
});
test('pasting never loses a line', () => {
  const src = 'عنوان\nمقادير الحشوة:\nكوب جبن\nمقادير العجينة:\n٣ كوب طحين\nطريقة التحضير\nنعجن\nنخبز', r = X.parseRecipe(src);
  assert.equal([r.title, ...r.parts.flatMap(p => [p.h, ...p.x])].length, 8);
});
test('shared text has no leftover symbols', () => { for (const r of X.RECIPES) assert.doesNotMatch(X.shareText(r, 2), /[{}~]|\[\d/, r.id); });
test('backup: only well formed recipes come back', () => {
  assert.equal(X.cleanBackup({ app: 'other' }), null); assert.equal(X.cleanBackup(null), null);
  const good = { id: 'n-abc', cat: 'cakes', title: 'كيك', at: 5, parts: [{ t: 'i', h: '', x: ['بيض'] }], pages: ['u-abcdefgh', '"><img>'] };
  const d = plain(X.cleanBackup({ app: 'mama-recipes', recipes: { a: good, b: { ...good, id: '"><script>' }, c: { ...good, cat: 'x' } }, photos: { 'u-abcdefgh': 'data:image/jpeg;base64,AA==', bad: 'data:text/html,x' }, fav: ['n-abc', '<b>'] }));
  assert.equal(d.recipes.length, 1); assert.deepEqual(d.recipes[0].pages, ['u-abcdefgh']); assert.deepEqual(Object.keys(d.photos), ['u-abcdefgh']); assert.deepEqual(d.fav, ['n-abc']);
});
