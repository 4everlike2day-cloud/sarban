// Sarban: closed beta gate.
// The game is served only to people with a signed, time-limited link.
// Link: https://game.silkpass.uz/?t=<token>; token = base64url(json{exp,who,n}).base64url(hmac)
const COOKIE = 'sarban_pass';
const enc = new TextEncoder();
const b64u = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const unb64u = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));

async function hmac(secret, data) {
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return b64u(await crypto.subtle.sign('HMAC', key, enc.encode(data)));
}
function safeEq(a, b) {
  if (a.length !== b.length) return false;
  let r = 0; for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
export async function makeToken(secret, hours, who) {
  const body = { exp: Date.now() + Math.round(hours * 3600e3), who: String(who || '').slice(0, 40), n: crypto.randomUUID().slice(0, 8) };
  const p = b64u(enc.encode(JSON.stringify(body)));
  return p + '.' + await hmac(secret, p);
}
export async function verify(secret, token) {
  if (!secret || !token || token.length > 600) return null;
  const [p, sig] = token.split('.');
  if (!p || !sig) return null;
  if (!safeEq(sig, await hmac(secret, p))) return null;
  let body; try { body = JSON.parse(new TextDecoder().decode(unb64u(p))); } catch { return null; }
  if (!body.exp || body.exp < Date.now()) return null;
  return body;
}
function cookie(req, name) {
  const m = (req.headers.get('Cookie') || '').match(new RegExp('(?:^|;\\s*)' + name + '=([^;]+)'));
  return m ? m[1] : null;
}
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function page(title, text, status = 200, extra = '') {
  return new Response(`<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Sarban — ${esc(title)}</title>
<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0b1730;color:#f3e8d0;font:16px/1.5 system-ui,sans-serif}main{max-width:520px;padding:28px;border:1px solid #2a3f66;border-radius:16px;background:#12264a}h1{font-family:Georgia,serif;font-weight:400;margin:0 0 10px}input,select,button{font:inherit;padding:8px 10px;border-radius:8px;border:1px solid #2a3f66;background:#0b1730;color:#f3e8d0;min-height:40px}button{background:#f2a93b;color:#1d1406;border:0;font-weight:700;cursor:pointer}label{display:block;margin:10px 0 4px}code{word-break:break-all;background:#0b1730;padding:8px;border-radius:8px;display:block}small{color:#c2b89f}</style></head>
<body><main><h1>${esc(title)}</h1>${text}${extra}</main></body></html>`,
    { status, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' } });
}

async function admin(req, env) {
  const form = `<form method="post"><label>Ключ администратора</label><input name="key" type="password" required autocomplete="current-password">
<label>Срок доступа</label><select name="hours"><option value="1">1 час</option><option value="3">3 часа</option><option value="24" selected>Сутки</option><option value="72">3 дня</option><option value="168">Неделя</option></select>
<label>Для кого (заметка)</label><input name="who" maxlength="40" placeholder="например, Алишер">
<p><button>Создать ссылку</button></p></form>`;
  if (req.method !== 'POST') return page('Ссылки для теста', '<p><small>Ссылка открывает игру на выбранный срок. Потом она недействительна.</small></p>', 200, form);
  const f = await req.formData();
  if (!env.ADMIN_KEY || !safeEq(String(f.get('key') || ''), env.ADMIN_KEY)) return page('Ссылки для теста', '<p>Неверный ключ.</p>', 403, form);
  const hours = Math.min(24 * 30, Math.max(0.25, Number(f.get('hours')) || 24));
  const who = String(f.get('who') || '');
  const t = await makeToken(env.LINK_SECRET, hours, who);
  const link = new URL(req.url).origin + '/?t=' + t;
  const until = new Date(Date.now() + hours * 3600e3).toLocaleString('ru-RU', { timeZone: 'Asia/Tashkent' });
  return page('Ссылка готова', `<p>${who ? 'Для: <b>' + esc(who) + '</b>. ' : ''}Действует до <b>${esc(until)}</b> (по Ташкенту).</p><code>${esc(link)}</code>`, 200, form);
}

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname === '/_admin') return admin(req, env);
    if (url.pathname === '/robots.txt') return new Response('User-agent: *\nDisallow: /\n', { headers: { 'Content-Type': 'text/plain' } });

    const t = url.searchParams.get('t');
    if (t) {
      const v = await verify(env.LINK_SECRET, t);
      if (!v) return page('Ссылка недействительна', '<p>Срок этой ссылки истёк или она повреждена. Попросите новую у автора игры.</p>', 403);
      url.searchParams.delete('t');
      const maxAge = Math.max(1, Math.floor((v.exp - Date.now()) / 1000));
      return new Response(null, { status: 302, headers: {
        Location: url.pathname + (url.search || ''),
        'Set-Cookie': `${COOKIE}=${t}; Max-Age=${maxAge}; Path=/; HttpOnly; Secure; SameSite=Lax`,
        'Cache-Control': 'no-store' } });
    }

    const pass = await verify(env.LINK_SECRET, cookie(req, COOKIE));
    if (!pass) return page('Sarban — закрытый тест', '<p>Игра сейчас доступна только по приглашению. Если у вас была ссылка, её срок истёк — попросите новую.</p>', 401);

    if (url.pathname === '/_session') return Response.json({ left: pass.exp - Date.now(), who: pass.who }, { headers: { 'Cache-Control': 'no-store' } });
    const res = await env.ASSETS.fetch(req);
    const out = new Response(res.body, res);
    out.headers.set('Cache-Control', 'private, no-store');
    out.headers.set('X-Robots-Tag', 'noindex');
    out.headers.set('X-Pass-Minutes-Left', String(Math.round((pass.exp - Date.now()) / 60e3)));
    return out;
  }
};
