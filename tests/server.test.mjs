import test from 'node:test';
import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';

const fake = new URL('../scripts/fake-blob.mjs', import.meta.url).href;
registerHooks({ resolve: (s, c, next) => (s === '@vercel/blob' ? { url: fake, shortCircuit: true } : next(s, c)) });
process.env.APP_PASSWORD = 'test-only'; process.env.BLOB_STORE_ID = 'local';
const lock = (await import('../middleware.js')).default, data = await import('../api/data.js'), photo = await import('../api/photo.js');
const ask = (path, o = {}) => new Request('http://localhost' + path, o);
const login = (password, ip) => lock(ask('/login', { method: 'POST', body: new URLSearchParams({ password }), headers: { 'x-real-ip': ip } }));
const cookie = (await login('test-only', '1.1.1.1')).headers.get('set-cookie').split(';')[0];

test('nothing is sent without the password', async () => {
  for (const p of ['/', '/recipes.js', '/pages/oct14.jpg', '/api/data', '/fonts.css']) assert.equal((await lock(ask(p))).status, 401, p);
  assert.equal((await data.GET(ask('/api/data'))).status, 401); // second lock
  assert.equal(await lock(ask('/', { headers: { cookie } })), undefined);
  assert.equal((await lock(ask('/', { headers: { cookie: cookie.slice(0, -1) + 'z' } }))).status, 401);
});
test('opening /login while signed in goes home', async () => assert.equal((await lock(ask('/login', { headers: { cookie } }))).headers.get('location'), '/'));
test('guessing is stopped after 8 tries, only for that address', async () => {
  await Promise.all(Array.from({ length: 8 }, () => login('nope', '2.2.2.2')));
  assert.equal((await login('test-only', '2.2.2.2')).status, 429);
  assert.equal((await login('test-only', '3.3.3.3')).status, 303);
});
test('two phones saving together keep both recipes, and old versions stay', async () => {
  const save = r => data.POST(ask('/api/data', { method: 'POST', headers: { cookie }, body: JSON.stringify({ cat: 'cakes', parts: [], ...r }) }));
  await Promise.all([save({ id: 'n-one', title: 'أ', at: 10 }), save({ id: 'n-two', title: 'ب', at: 10 })]);
  await save({ id: 'n-one', title: 'أ٢', at: 20 }); await save({ id: 'n-one', title: 'قديم', at: 15 });
  const { recipes } = await (await data.GET(ask('/api/data', { headers: { cookie } }))).json();
  assert.equal(recipes['n-one'].title, 'أ٢'); assert.equal(recipes['n-one'].prev.title, 'أ'); assert.equal(recipes['n-two'].title, 'ب');
  assert.equal((await save({ id: 'n-bad', cat: 'cakes', title: '' })).status, 400);
});
test('only JPEG photos are accepted', async () => {
  const send = body => photo.POST(ask('/api/photo?id=u-abcdefgh', { method: 'POST', headers: { cookie }, body }));
  assert.equal((await send(new Uint8Array([1, 2, 3]))).status, 400); assert.equal((await send(new Uint8Array([0xff, 0xd8, 1]))).status, 200);
  assert.equal((await photo.GET(ask('/api/photo?id=u-abcdefgh', { headers: { cookie } }))).headers.get('content-type'), 'image/jpeg');
});
