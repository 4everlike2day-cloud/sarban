// Сервер статистики и рейтинга «Караван-баши» (Cloudflare Worker + D1)
const ORIGINS = ['https://game.silkpass.uz', 'http://localhost:8000'];
const BAD = ['хуй','хуе','хуё','хуя','хую','хуи','пизд','ебан','ебат','ебал','ебуч','ебло','еблан','заеб','уеба','выеб','отъеб','долбоеб','бляд','блят','бля','сука','суки','сучк','мудак','мудил','пидор','пидар','педик','гандон','залуп','шлюх','дроч','шалав','хер ','fuck','shit','cunt','bitch','nigg','fag','porn','dick','pussy','whore','jalab','qotoq','sikay','suka','blyad','blya','pizd','huy','hui','xuy','xui','ebat','eban','ebal','pidor','pidar','mudak','gandon','zalup','shlyuh','dolboeb','eblan','gitler','гитлер','нацист','игил','isis','admin','админ','модератор','moderator','claude','anthropic','silkpass'];
const MAP = {a:'а',e:'е',o:'о',p:'р',c:'с',x:'х',y:'у',k:'к',m:'м',t:'т',b:'в',h:'н','0':'о','1':'и','3':'з','4':'ч','6':'б','@':'а','$':'с','ё':'е'};
function norm(t){const low=t.toLowerCase();const cyr=low.replace(/[aeopcxykmtbh01346@$ё]/g,ch=>MAP[ch]||ch).replace(/[^а-яa-z]/g,'').replace(/(.)\1+/g,'$1');const lat=low.replace(/[^a-z]/g,'').replace(/(.)\1+/g,'$1');return [cyr,lat,low.replace(/\s+/g,' ')]}
function nickBad(t, extra){t=(t||'').trim();if(t.length<3||t.length>20)return 'Ник: от 3 до 20 знаков';if(!/^[A-Za-zА-Яа-яЁё0-9 _.\-]+$/.test(t))return 'Недопустимые знаки';if(/^\d+$/.test(t))return 'Ник не может состоять только из цифр';
  const [a,b,c]=norm(t);if(BAD.concat(extra||[]).some(w=>{const x=w.trim();return a.includes(norm(x)[0])||b.includes(x)||c.includes(w)}))return 'Такой ник нельзя: выберите другой';return ''}
// Пересчёт очков на сервере (формула та же, что в игре; присланный клиентом итог не используется)
function score(d){const st=d.st||{};const P=Math.max(0,(d.worth||0)-(d.startWorth||0)),G=Math.min(28,(d.visited||[]).length);
  const A=Math.min(st.tr||0,20*(G+(d.days||0)/10+5))+2*(st.ev||0)+3*(st.q||0)+2*(st.fd||0)+(st.jb||0)+5*Math.min(st.ln||0,24);
  const nA=Math.min(40,(d.ach||[]).length);const B=((d.ach||[]).includes('path')?200:0)+10*nA;
  const M={easy:0.6,normal:1,hard:1.5}[d.diff]||1,V=d.end==='dead'&&!d.old?0.8:1;
  return Math.round(M*(100*Math.log2(1+P/50)+40*G+15*Math.sqrt(A)+B)*V)}
// Правдоподобие: не больше ~80 серебра чистой прибыли в игровой день сверх 2000 и не больше 2 новых городов за 10 дней
function plausible(d){const days=Math.max(1,d.days||0);const P=(d.worth||0)-(d.startWorth||0);
  if(P>2000+80*days)return false;if((d.visited||[]).length>3+days/8)return false;if((d.st&&d.st.ev||0)>days*2+20)return false;return true}
const j=(o,s,h)=>new Response(JSON.stringify(o),{status:s||200,headers:Object.assign({'content-type':'application/json; charset=utf-8'},h||{})});
async function body(req){const t=await req.text();if(t.length>40000)throw new Error('too big');return JSON.parse(t)}
export default {
  async fetch(req, env) {
    const url = new URL(req.url), o = req.headers.get('origin') || '';
    const cors = {'access-control-allow-origin': ORIGINS.includes(o) ? o : ORIGINS[0], 'access-control-allow-methods':'GET,POST,OPTIONS','access-control-allow-headers':'content-type'};
    if (req.method === 'OPTIONS') return new Response(null, {headers: cors});
    const now = Date.now(), country = (req.cf && req.cf.country) || '';
    try {
      if (url.pathname === '/v1/snap' && req.method === 'POST') {
        const d = await body(req); if (!d.gid || !d.pid) return j({err:'bad'},400,cors);
        await env.DB.prepare(`INSERT INTO games (gid,pid,v,diff,mode,home,nat,rel,start,days,city,screen,end_kind,cause,old,worth,start_worth,cities,visited,st,ach,score,active,evc,tabs,mob,country,created,updated)
          VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)
          ON CONFLICT(gid) DO UPDATE SET v=excluded.v,days=excluded.days,city=excluded.city,screen=excluded.screen,end_kind=excluded.end_kind,cause=excluded.cause,old=excluded.old,worth=excluded.worth,cities=excluded.cities,visited=excluded.visited,st=excluded.st,ach=excluded.ach,score=excluded.score,active=MAX(active,excluded.active),evc=excluded.evc,tabs=excluded.tabs,updated=excluded.updated`)
          .bind(String(d.gid).slice(0,40),String(d.pid).slice(0,40),d.v||'',d.diff||'',d.mode||'',d.home||'',d.nat||'',d.rel||'',d.start|0,d.days|0,d.city||'',d.screen||'',d.end||null,d.cause||null,d.old?1:0,d.worth|0,d.startWorth|0,(d.visited||[]).length,JSON.stringify(d.visited||[]).slice(0,600),JSON.stringify(d.st||{}).slice(0,400),JSON.stringify(d.ach||[]).slice(0,1200),score(d),d.active|0,JSON.stringify(d.evc||{}).slice(0,20000),JSON.stringify(d.tabs||{}).slice(0,600),d.mob?1:0,country,now,now).run();
        return j({ok:1},200,cors);
      }
      if (url.pathname === '/v1/err' && req.method === 'POST') {
        const d = await body(req); const c = await env.DB.prepare('SELECT COUNT(*) n FROM errors WHERE ts>?').bind(now-86400000).first();
        if ((c&&c.n||0) < 2000) await env.DB.prepare('INSERT INTO errors (v,m,l,country,ts) VALUES (?,?,?,?,?)').bind(String(d.v||'').slice(0,20),String(d.m||'').slice(0,300),d.l|0,country,now).run();
        return j({ok:1},200,cors);
      }
      if (url.pathname === '/v1/fb' && req.method === 'POST') {
        const d = await body(req); const text = String(d.text||'').trim().slice(0,4000);
        if (text.length < 3) return j({err:'Напишите хотя бы пару слов'},400,cors);
        const ip = req.headers.get('cf-connecting-ip')||''; const iph = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(ip+'sarban')))).slice(0,8).map(b=>b.toString(16).padStart(2,'0')).join('');
        const r = await env.DB.prepare('SELECT COUNT(*) n FROM feedback WHERE iph=? AND ts>?').bind(iph, now-3600000).first();
        if ((r&&r.n||0) >= 10) return j({err:'Слишком много отзывов подряд — попробуйте через час'},429,cors);
        const kind=String(d.kind||'').slice(0,60), contact=String(d.contact||'').slice(0,200), ctx=String(d.ctx||'').slice(0,3000), v=String(d.v||'').slice(0,20);
        await env.DB.prepare('INSERT INTO feedback (kind,text,contact,ctx,v,country,iph,ts) VALUES (?,?,?,?,?,?,?,?)').bind(kind,text,contact,ctx,v,country,iph,now).run();
        // Письмо на почту — только если в wrangler.toml подключена привязка send_email FB_MAIL (нужна Email Routing в Cloudflare)
        if (env.FB_MAIL) { try { const { EmailMessage } = await import('cloudflare:email');
          const raw = ['From: Karavan-bashi <feedback@silkpass.uz>','To: hello@silkpass.uz','Subject: =?UTF-8?B?'+btoa(unescape(encodeURIComponent('Отзыв '+v+': '+kind)))+'?=','MIME-Version: 1.0','Content-Type: text/plain; charset=utf-8','Content-Transfer-Encoding: 8bit','',text+(contact?'\n\nСвязь: '+contact:'')+'\n\n'+ctx].join('\r\n');
          await env.FB_MAIL.send(new EmailMessage('feedback@silkpass.uz','hello@silkpass.uz',raw)); } catch(e) {} }
        return j({ok:1},200,cors);
      }
      if (url.pathname === '/v1/score' && req.method === 'POST') {
        const d = await body(req); if (!d.gid || !d.pid || !d.end) return j({err:'Рейтинг принимает только завершённые партии'},200,cors);
        const extra = (await env.DB.prepare('SELECT word FROM banned').all()).results.map(r=>r.word);
        const e = nickBad(d.nick, extra); if (e) return j({err:e},200,cors);
        const n = await env.DB.prepare('SELECT COUNT(*) n FROM scores WHERE pid=? AND created>?').bind(d.pid, now-86400000).first();
        if ((n&&n.n||0) >= 10) return j({err:'Слишком много записей за сутки, попробуйте завтра'},200,cors);
        const sc = score(d), ok = plausible(d);
        await env.DB.prepare('INSERT INTO scores (gid,pid,nick,hidden,score,diff,mode,cities,days,created) VALUES (?,?,?,?,?,?,?,?,?,?) ON CONFLICT(gid) DO UPDATE SET nick=excluded.nick,score=excluded.score,hidden=excluded.hidden')
          .bind(String(d.gid).slice(0,40), d.pid, d.nick.trim(), ok?0:1, sc, d.diff||'', d.mode||'', (d.visited||[]).length, d.days|0, now).run();
        const r = await env.DB.prepare('SELECT COUNT(*) n FROM scores WHERE hidden=0 AND score>?').bind(sc).first();
        const t = await env.DB.prepare('SELECT COUNT(*) n FROM scores WHERE hidden=0').first();
        return j({ok:1, score:sc, rank:(r.n||0)+1, of:Math.max(t.n||0,1), hidden:!ok},200,cors);
      }
      if (url.pathname === '/v1/top') {
        const diff = url.searchParams.get('diff'), lim = Math.min(100, +url.searchParams.get('limit') || 20), week = url.searchParams.get('period') === 'week';
        let q = 'SELECT nick,score,diff,mode,cities,days,created FROM scores WHERE hidden=0', a = [];
        if (diff) { q += ' AND diff=?'; a.push(diff); } if (week) { q += ' AND created>?'; a.push(now-7*86400000); }
        q += ' ORDER BY score DESC LIMIT ' + lim;
        const rows = (await env.DB.prepare(q).bind(...a).all()).results;
        return j({rows},200,Object.assign({'cache-control':'public, max-age=60'},cors));
      }
      // ---------- админка ----------
      if (url.pathname.startsWith('/admin')) {
        if (!env.ADMIN_KEY || url.searchParams.get('key') !== env.ADMIN_KEY) return new Response('Нужен ключ: /admin?key=…', {status:401, headers:{'content-type':'text/plain; charset=utf-8'}});
        const key = encodeURIComponent(url.searchParams.get('key'));
        if (url.pathname === '/admin/hide') { await env.DB.prepare('UPDATE scores SET hidden=? WHERE gid=?').bind(url.searchParams.get('show')?0:1, url.searchParams.get('gid')).run(); return Response.redirect(url.origin+'/admin?key='+key, 302); }
        if (url.pathname === '/admin/ban') { const w=(url.searchParams.get('w')||'').toLowerCase().trim(); if (w) { await env.DB.prepare('INSERT OR IGNORE INTO banned (word) VALUES (?)').bind(w).run(); await env.DB.prepare("UPDATE scores SET hidden=1 WHERE lower(nick) LIKE ?").bind('%'+w+'%').run(); } return Response.redirect(url.origin+'/admin?key='+key, 302); }
        return new Response(await adminPage(env, key, now), {headers:{'content-type':'text/html; charset=utf-8'}});
      }
      return j({err:'not found'},404,cors);
    } catch (e) { if(env.DEBUG)console.log(e); return j({err:'server'},500,cors); }
  }
};
async function adminPage(env, key, now) {
  const q = async (s, ...a) => (await env.DB.prepare(s).bind(...a).all()).results;
  const day = 86400000, since = now - 30*day;
  const daily = await q("SELECT date(created/1000,'unixepoch') d, COUNT(*) games, COUNT(DISTINCT pid) players, SUM(end_kind IS NOT NULL) finished, ROUND(AVG(active)/60.0,1) avg_min FROM games WHERE created>? GROUP BY d ORDER BY d DESC", since);
  const byDiff = await q("SELECT diff, mode, COUNT(*) games, ROUND(AVG(days)) avg_days, ROUND(AVG(cities),1) avg_cities, ROUND(AVG(score)) avg_score, ROUND(AVG(active)/60.0,1) avg_min FROM games WHERE created>? GROUP BY diff, mode ORDER BY games DESC", since);
  const ends = await q("SELECT COALESCE(cause, end_kind, 'не закончена') k, COUNT(*) n FROM games WHERE created>? GROUP BY k ORDER BY n DESC LIMIT 20", since);
  const drop = await q("SELECT screen||' · '||city k, COUNT(*) n FROM games WHERE created>? AND end_kind IS NULL AND updated<? GROUP BY k ORDER BY n DESC LIMIT 15", since, now-day);
  const homes = await q("SELECT home k, COUNT(*) n FROM games WHERE created>? GROUP BY k ORDER BY n DESC", since);
  const countries = await q("SELECT country k, COUNT(DISTINCT pid) n FROM games WHERE created>? GROUP BY k ORDER BY n DESC LIMIT 15", since);
  const ret = await q("SELECT COUNT(*) n FROM (SELECT pid, COUNT(DISTINCT date(created/1000,'unixepoch')) d FROM games GROUP BY pid HAVING d>1)");
  const allp = await q("SELECT COUNT(DISTINCT pid) n FROM games");
  const evRows = await q("SELECT evc, tabs, visited FROM games WHERE created>? LIMIT 3000", since);
  const evc = {}, tabs = {}, vis = {};
  for (const r of evRows) { try { const e = JSON.parse(r.evc||'{}'); for (const k in e) { evc[k] = evc[k] || []; (e[k]||[]).forEach((v,i)=>{ evc[k][i]=(evc[k][i]||0)+(v||0) }) } const t = JSON.parse(r.tabs||'{}'); for (const k in t) tabs[k]=(tabs[k]||0)+t[k]; JSON.parse(r.visited||'[]').forEach(c=>vis[c]=(vis[c]||0)+1) } catch(e){} }
  const evTop = Object.entries(evc).map(([k,a])=>[k,a.reduce((x,y)=>x+(y||0),0),a.join(' / ')]).sort((a,b)=>b[1]-a[1]).slice(0,40);
  const scores = await q('SELECT gid,nick,hidden,score,diff,cities,days,created FROM scores ORDER BY created DESC LIMIT 100');
  const errs = await q('SELECT v,m,l,COUNT(*) n FROM errors WHERE ts>? GROUP BY v,m,l ORDER BY n DESC LIMIT 20', now-7*day);
  const fbs = await q('SELECT ts,v,kind,text,contact,ctx,country FROM feedback ORDER BY ts DESC LIMIT 100');
  const T = (title, rows, cols) => '<h2>'+title+'</h2><table><tr>'+cols.map(c=>'<th>'+c+'</th>').join('')+'</tr>'+rows.map(r=>'<tr>'+(Array.isArray(r)?r:Object.values(r)).map(v=>'<td>'+String(v==null?'':v).replace(/[<>&]/g,'')+'</td>').join('')+'</tr>').join('')+'</table>';
  return '<!doctype html><meta charset="utf-8"><title>Караван-баши — статистика</title><style>body{font:14px system-ui;margin:20px;background:#15131a;color:#eee}table{border-collapse:collapse;margin:6px 0 18px}td,th{border:1px solid #444;padding:3px 8px;text-align:left}h2{margin:18px 0 4px;font-size:17px;color:#f2a93b}a{color:#9cf}</style>'+
    '<h1>Отзывы игроков</h1>'+(fbs.length?fbs.map(f=>'<div style="border:1px solid #444;border-radius:8px;padding:8px 12px;margin:8px 0"><b>'+new Date(f.ts).toISOString().slice(0,16).replace('T',' ')+' · '+String(f.v||'').replace(/[<>&]/g,'')+' · '+String(f.kind||'').replace(/[<>&]/g,'')+' · '+(f.country||'')+'</b><p style="white-space:pre-wrap">'+String(f.text||'').replace(/[<>&]/g,'')+'</p>'+(f.contact?'<p>Связь: '+String(f.contact).replace(/[<>&]/g,'')+'</p>':'')+'<details><summary>данные игры</summary><pre style="white-space:pre-wrap">'+String(f.ctx||'').replace(/[<>&]/g,'')+'</pre></details></div>').join(''):'<p>Пока нет.</p>')+'<h1>Статистика за 30 дней</h1><p>Игроков всего: '+(allp[0].n||0)+'; возвращались в другой день: '+(ret[0].n||0)+'</p>'+
    T('По дням', daily, ['день','партий','игроков','завершено','мин. в среднем'])+
    T('Уровни и режимы', byDiff, ['уровень','режим','партий','дней в игре','городов','очков','мин.'])+
    T('Чем закончились партии', ends, ['исход','партий'])+
    T('Где бросают (не завершены, не обновлялись сутки)', drop, ['экран · город','партий'])+
    T('Стартовые города', homes, ['город','партий'])+
    T('Посещаемость городов', Object.entries(vis).sort((a,b)=>b[1]-a[1]), ['город','партий'])+
    T('Вкладки города', Object.entries(tabs).sort((a,b)=>b[1]-a[1]), ['вкладка','открытий'])+
    T('События: всего и по вариантам выбора', evTop, ['событие','раз','варианты 1 / 2 / 3 …'])+
    T('Страны', countries, ['страна','игроков'])+
    '<h2>Рейтинг: последние записи</h2><p>Запретить слово навсегда: <form method="get" action="/admin/ban" style="display:inline"><input type="hidden" name="key" value="'+decodeURIComponent(key).replace(/"/g,'')+'"><input name="w" placeholder="слово"><button>Запретить</button></form></p>'+
    '<table><tr><th>ник</th><th>очки</th><th>уровень</th><th>городов</th><th>дней</th><th>скрыт</th><th></th></tr>'+scores.map(s=>'<tr><td>'+String(s.nick).replace(/[<>&]/g,'')+'</td><td>'+s.score+'</td><td>'+s.diff+'</td><td>'+s.cities+'</td><td>'+s.days+'</td><td>'+(s.hidden?'да':'')+'</td><td><a href="/admin/hide?key='+key+'&gid='+encodeURIComponent(s.gid)+(s.hidden?'&show=1':'')+'">'+(s.hidden?'показать':'скрыть')+'</a></td></tr>').join('')+'</table>'+
    T('Ошибки скриптов за 7 дней', errs, ['версия','сообщение','строка','раз']);
}
