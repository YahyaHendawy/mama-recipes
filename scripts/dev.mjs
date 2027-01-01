// npm run dev: the real site (password lock, API, files) at http://localhost:4000, with fake storage.
// PASSWORD and STORE=0 (no storage) can be set to try other cases.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { registerHooks } from 'node:module';
import { extname, join, normalize } from 'node:path';

const fake = new URL('./fake-blob.mjs', import.meta.url).href;
registerHooks({ resolve: (s, c, next) => (s === '@vercel/blob' ? { url: fake, shortCircuit: true } : next(s, c)) });
process.env.APP_PASSWORD ??= 'mama';
if (process.env.STORE !== '0') process.env.BLOB_STORE_ID = 'local';

const root = new URL('../', import.meta.url).pathname.replaceAll('%20', ' ');
const lock = (await import('../middleware.js')).default;
const api = { '/api/data': await import('../api/data.js'), '/api/photo': await import('../api/photo.js') };
const { headers } = JSON.parse(await readFile(join(root, 'vercel.json'), 'utf8'));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };

async function answer(req) {
  const { pathname } = new URL(req.url), locked = await lock(req.clone());
  if (locked) return locked;
  if (api[pathname]) return (api[pathname][req.method] || (() => new Response('', { status: 405 })))(req);
  try {
    const file = normalize(join(root, 'public', pathname === '/' ? 'index.html' : pathname));
    return new Response(await readFile(file), { headers: { 'content-type': TYPES[extname(file)] || 'application/octet-stream', ...Object.fromEntries(headers.flatMap(h => h.headers).map(h => [h.key, h.value])) } });
  } catch { return new Response('not found', { status: 404 }); }
}
const port = Number(process.env.PORT) || 4000;
createServer(async (q, s) => {
  const chunks = []; for await (const c of q) chunks.push(c);
  const r = await answer(new Request(`http://localhost:${port}${q.url}`, { method: q.method, headers: q.headers, body: chunks.length ? Buffer.concat(chunks) : undefined }));
  s.writeHead(r.status, Object.fromEntries(r.headers)); s.end(Buffer.from(await r.arrayBuffer()));
}).listen(port, () => console.log(`http://localhost:${port}`));
