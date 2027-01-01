// قفل التطبيق: لا يخرج أي ملف من الخادم قبل كتابة كلمة السر (APP_PASSWORD في Vercel).
// Every request passes through here. Without a valid cookie only the login page is returned.
const COOKIE = 'mama_session';
const OPEN = new Set(['/icon.png', '/manifest.webmanifest']); // no recipes in these
const enc = new TextEncoder();

async function sign(secret, text) {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const sig = await crypto.subtle.sign('HMAC', key, enc.encode(text));
  return [...new Uint8Array(sig)].map(b => b.toString(16).padStart(2, '0')).join('');
}
function equal(a, b) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

// Slows down guessing: after 8 wrong passwords an address waits 10 minutes. Kept in memory, so each server copy counts
// on its own. A long password is still the real protection.
const tries = new Map(), LIMIT = 8, WAIT = 600_000;
const tooMany = who => { const t = tries.get(who); if (t && t.until < Date.now()) tries.delete(who); return (tries.get(who)?.n || 0) >= LIMIT; };
function wrong(who) {
  if (tries.size > 5000) tries.clear();
  tries.set(who, { n: (tries.get(who)?.n || 0) + 1, until: Date.now() + WAIT });
}

const page = (message, form = true) => `<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>وصفات ماما</title>
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><meta name="theme-color" content="#a81241">
<link rel="manifest" href="/manifest.webmanifest"><link rel="icon" href="/icon.png"><link rel="apple-touch-icon" href="/icon.png">
<style>*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:#a81241;color:#fff;font:20px/1.7 Tahoma,Arial,sans-serif;padding:20px}
main{width:100%;max-width:380px;text-align:center}img{width:150px}h1{margin:0 0 12px;font-size:38px}label{display:block;margin-bottom:6px}
input,button{width:100%;height:56px;border:0;border-radius:14px;font:inherit;padding:0 18px}input{background:#fff;color:#2b0c17}button{background:#ffc933;color:#2b0c17;font-weight:700;margin-top:12px;cursor:pointer}
p{background:#7d0b2f;border-radius:14px;padding:10px 16px}:focus-visible{outline:3px solid #ffc933;outline-offset:3px}</style></head>
<body><main><img src="/icon.png" alt=""><h1>وصفات ماما</h1>${message ? `<p role="alert">${message}</p>` : ''}
${form ? '<form method="post" action="/login"><label for="password">كلمة السر</label><input id="password" name="password" type="password" autocomplete="current-password" required autofocus><button>دخول</button></form>' : ''}</main></body></html>`;

const reply = (status, html) => new Response(html, {
  status,
  headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-store', 'x-robots-tag': 'noindex, nofollow',
    'content-security-policy': "default-src 'none'; style-src 'unsafe-inline'; img-src 'self'; manifest-src 'self'; form-action 'self'; base-uri 'none'; frame-ancestors 'none'",
    'x-frame-options': 'DENY', 'x-content-type-options': 'nosniff', 'referrer-policy': 'no-referrer' },
});

export default async function middleware(request) {
  const { pathname } = new URL(request.url);
  if (OPEN.has(pathname)) return;

  const password = process.env.APP_PASSWORD;
  if (!password) return reply(503, page('لم يتم ضبط كلمة السر بعد. أضف APP_PASSWORD في إعدادات Vercel ثم أعد النشر.', false));

  const token = await sign(password, 'mama-recipes-v1');

  if (pathname === '/login' && request.method === 'POST') {
    const who = (request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for') || '').split(',')[0].trim();
    if (tooMany(who)) return reply(429, page('محاولات كثيرة. انتظري ١٠ دقائق ثم جرّبي من جديد.'));
    const typed = String(new URLSearchParams(await request.text()).get('password') || '').trim();
    if (equal(await sign(password, typed), await sign(password, password.trim()))) {
      tries.delete(who);
      return new Response(null, {
        status: 303,
        headers: {
          location: '/',
          'cache-control': 'no-store',
          'set-cookie': `${COOKIE}=${token}; Path=/; Max-Age=31536000; HttpOnly; Secure; SameSite=Lax`,
        },
      });
    }
    wrong(who);
    await new Promise(r => setTimeout(r, 1000));
    return reply(401, page('كلمة السر غير صحيحة'));
  }

  const cookies = (request.headers.get('cookie') || '').split(';').map(c => c.trim());
  const sent = cookies.find(c => c.startsWith(COOKIE + '='))?.slice(COOKIE.length + 1) || '';
  if (equal(sent, token)) {
    if (pathname === '/login') return new Response(null, { status: 303, headers: { location: '/', 'cache-control': 'no-store' } }); // already signed in
    return; // serve the file
  }
  return reply(401, page(''));
}
