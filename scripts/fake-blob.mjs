// Local stand-in for @vercel/blob: keeps everything in memory, so nothing real is ever touched.
const files = new Map();
let n = 0;
export async function get(name) {
  const f = files.get(name);
  return f ? { stream: new Blob([f.data]).stream(), blob: { etag: f.etag } } : null;
}
export async function put(name, data, o = {}) {
  const old = files.get(name);
  if (o.ifMatch ? !old || old.etag !== o.ifMatch : old && !o.allowOverwrite) throw new Error('precondition failed');
  files.set(name, { data, etag: String(++n) });
  return { pathname: name };
}
