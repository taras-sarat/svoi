<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
<meta name="theme-color" content="#000000">
<title>СВОИ</title>
<style>
*{box-sizing:border-box;margin:0;padding:0;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Segoe UI",Roboto,sans-serif;-webkit-tap-highlight-color:transparent}
body{background:#000;color:#f4f4f5;height:100dvh;display:flex;overflow:hidden}
.hide{display:none!important}
input,button{font-size:15px;border:none;outline:none}
.auth{margin:auto;width:92%;max-width:350px;padding:28px 22px;background:#0c0d11;border:1px solid #1e2028;border-radius:26px;box-shadow:0 24px 60px rgba(0,0,0,.9);display:flex;flex-direction:column;gap:12px}
.auth h2{text-align:center;font-size:24px;font-weight:800;letter-spacing:-.5px;color:#fff}
.inp{background:#14161d;border:1px solid #22252f;color:#fff;padding:13px 16px;border-radius:15px;width:100%;transition:.2s}
.inp:focus{border-color:#52525b}
.btn{background:#fff;color:#000;font-weight:700;padding:13px;border-radius:15px;cursor:pointer}
.btn:active{transform:scale(.97)}
.app{display:flex;height:100%;width:100%}
.side{width:330px;background:#08090c;border-right:1px solid #181a20;display:flex;flex-direction:column}
.top{padding:14px 18px;background:rgba(10,11,15,.85);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);border-bottom:1px solid #181a20;display:flex;justify-content:space-between;align-items:center;font-weight:700;font-size:16px}
.list{flex:1;overflow-y:auto;padding:8px}
.chat-item{display:flex;align-items:center;gap:12px;padding:11px 12px;border-radius:16px;cursor:pointer;margin-bottom:3px;transition:.15s}
.chat-item:hover{background:#111319}
.chat-item.act{background:#161821}
.ava{width:46px;height:46px;border-radius:50%;background:#1c1f2a;border:1px solid #2b2f3d;color:#fff;font-weight:700;font-size:17px;display:flex;align-items:center;justify-content:center;flex-shrink:0}
.main{flex:1;display:flex;flex-direction:column;background:#000;position:relative}
.feed{flex:1;padding:16px 14px 82px;overflow-y:auto;display:flex;flex-direction:column;gap:8px}
.msg{background:#12141b;border:1px solid #1e212b;padding:10px 14px;border-radius:20px;border-bottom-left-radius:5px;max-width:78%;align-self:flex-start;font-size:14.5px;line-height:1.4;word-break:break-word}
.msg.me{background:#232734;border-color:#323748;border-bottom-left-radius:20px;border-bottom-right-radius:5px;align-self:flex-end}
.msg b{display:block;font-size:11.5px;color:#a1a1aa;margin-bottom:3px}
.msg.me b{display:none}
.meta{font-size:10px;color:#71717a;text-align:right;margin-top:3px}
.bar-wrap{position:absolute;bottom:0;left:0;right:0;padding:10px 12px 14px;background:linear-gradient(to top,#000 65%,transparent)}
.bar{background:#12141b;border:1px solid #232631;border-radius:24px;padding:5px 6px 5px 16px;display:flex;gap:8px;align-items:center}
.bar input{flex:1;background:transparent;color:#fff;padding:8px 0}
.send{width:38px;height:38px;border-radius:50%;background:#fff;color:#000;font-weight:900;cursor:pointer;flex-shrink:0}
.back{display:none;background:#161821;color:#fff;width:34px;height:34px;border-radius:50%;cursor:pointer;margin-right:10px;font-weight:700}
@media(max-width:768px){
  .side{width:100%}
  .main{width:100%;display:none}
  body.open .side{display:none}
  body.open .main{display:flex}
  .back{display:inline-block}
}
</style>
</head>
<body>

<div id="auth" class="auth">
  <h2>СВОИ</h2>
  <input id="nameInp" class="inp" placeholder="Ваше имя">
  <input id="fbInp" class="inp" placeholder="Firebase URL (необязательно)">
  <button id="loginBtn" class="btn">Войти</button>
</div>

<div id="app" class="app hide">
  <div class="side">
    <div class="top">
      <span id="meTitle">СВОИ</span>
      <button id="outBtn" style="background:#161821;color:#a1a1aa;font-size:12px;padding:6px 11px;border-radius:10px;cursor:pointer">Выйти</button>
    </div>
    <div class="list" id="chatList"></div>
  </div>

  <div class="main">
    <div class="top">
      <div style="display:flex;align-items:center">
        <button id="backBtn" class="back">←</button>
        <div class="ava" id="headAva" style="width:38px;height:38px;font-size:15px;margin-right:10px">С</div>
        <div>
          <div id="headName" style="font-size:15px">Общий чат</div>
          <div style="font-size:11px;color:#22c55e;font-weight:500">в сети</div>
        </div>
      </div>
    </div>
    <div class="feed" id="feed"></div>
    <div class="bar-wrap">
      <form class="bar" id="form">
        <input id="msgInp" placeholder="Сообщение..." autocomplete="off">
        <button type="submit" class="send">↑</button>
      </form>
    </div>
  </div>
</div>

<script>
const CHATS = [
  { id: 'c1', name: 'Общий чат', ava: 'С' },
  { id: 'c2', name: 'Семья', ava: '♥' },
  { id: 'c3', name: 'Друзья', ava: 'Д' },
  { id: 'c4', name: 'Избранное', ava: '★' }
];

let db = JSON.parse(localStorage.getItem('svoi_dark')) || { u: '', fb: '', act: 'c1', m: {} };
const $ = id => document.getElementById(id);
const save = () => localStorage.setItem('svoi_dark', JSON.stringify(db));

function renderChats() {
  $('chatList').innerHTML = CHATS.map(c => {
    const arr = db.m[c.id] || [];
    const last = arr.length ? arr[arr.length - 1].t : 'Нет сообщений';
    return `<div class="chat-item ${db.act===c.id?'act':''}" onclick="openChat('${c.id}')">
      <div class="ava">${c.ava}</div>
      <div style="min-width:0;flex:1">
        <div style="font-weight:600;margin-bottom:3px">${c.name}</div>
        <div style="font-size:13px;color:#71717a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${last}</div>
      </div>
    </div>`;
  }).join('');
}

function renderFeed() {
  const arr = db.m[db.act] || [];
  $('feed').innerHTML = arr.map(x => `
    <div class="msg ${x.u===db.u?'me':''}">
      <b>${x.u}</b>${x.t}
      <div class="meta">${x.tm || ''} ${x.u===db.u?'✓✓':''}</div>
    </div>`).join('');
  $('feed').scrollTop = 999999;
}

window.openChat = id => {
  db.act = id;
  const c = CHATS.find(x => x.id === id);
  $('headName').textContent = c.name;
  $('headAva').textContent = c.ava;
  document.body.classList.add('open');
  save();
  renderChats();
  renderFeed();
  pull();
};

async function pull() {
  if (!db.fb) return;
  try {
    const r = await fetch(`${db.fb}/wa_${db.act}.json`);
    const d = await r.json();
    if (d) {
      db.m[db.act] = Object.values(d).sort((a, b) => a.ts - b.ts);
      save();
      renderChats();
      renderFeed();
    }
  } catch (e) {}
}

function start() {
  if (!db.u) return;
  $('auth').classList.add('hide');
  $('app').classList.remove('hide');
  $('meTitle').textContent = db.u;
  renderChats();
  renderFeed();
  if (db.fb) { pull(); setInterval(pull, 2500); }
}

$('loginBtn').onclick = () => {
  const u = $('nameInp').value.trim();
  if (!u) return alert('Введите имя');
  db.u = u;
  db.fb = $('fbInp').value.trim().replace(/\/+$/, '');
  save();
  start();
};

$('outBtn').onclick = () => { db.u = ''; save(); location.reload(); };
$('backBtn').onclick = () => document.body.classList.remove('open');

$('form').onsubmit = async e => {
  e.preventDefault();
  const t = $('msgInp').value.trim();
  if (!t) return;
  $('msgInp').value = '';
  const d = new Date();
  const tm = d.getHours().toString().padStart(2,'0') + ':' + d.getMinutes().toString().padStart(2,'0');
  const msg = { u: db.u, t, tm, ts: Date.now() };
  (db.m[db.act] = db.m[db.act] || []).push(msg);
  save();
  renderChats();
  renderFeed();
  if (db.fb) fetch(`${db.fb}/wa_${db.act}.json`, { method: 'POST', body: JSON.stringify(msg) });
};

start();
</script>
</body>
</html>
