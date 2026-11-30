<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<meta name="theme-color" content="#030407">
<title>СВОИ</title>
<style>
:root{
--bg:#030407;--card:#11141d;--card2:#191e2b;--brd:rgba(255,255,255,.08);
--au:#fbbf24;--gold:linear-gradient(135deg,#fde047,#f59e0b,#b45309);
--txt:#f8fafc;--mut:#71717a;--grn:#22c55e
}
*{box-sizing:border-box;margin:0;padding:0;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Display","Segoe UI",Roboto,sans-serif;-webkit-tap-highlight-color:transparent}
body{background:radial-gradient(circle at 18% 0%,rgba(245,158,11,.11),transparent 38%),radial-gradient(circle at 85% 100%,rgba(56,189,248,.09),transparent 42%),var(--bg);color:var(--txt);height:100dvh;display:flex;overflow:hidden}
.hide{display:none!important}
input,button{font-size:15px;border:none;outline:none;font-family:inherit}
.app{display:flex;height:100%;width:100%}
.side{width:345px;background:rgba(9,11,16,.85);backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);border-right:1px solid var(--brd);display:flex;flex-direction:column}
.top{padding:14px 18px;background:rgba(12,14,20,.82);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);border-bottom:1px solid var(--brd);display:flex;justify-content:space-between;align-items:center;min-height:62px}
.title-grp{display:flex;align-items:center;gap:10px;font-weight:800;font-size:18px;cursor:pointer}
.badge{font-size:10px;font-weight:800;padding:3px 8px;border-radius:10px;background:rgba(251,191,36,.14);color:var(--au);border:1px solid rgba(251,191,36,.3)}
.ico-btn{width:36px;height:36px;border-radius:12px;background:var(--card2);border:1px solid var(--brd);color:var(--txt);display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:16px}
.ico-btn:active{transform:scale(.92)}
.search-box{padding:10px 14px 4px}
.search-box input{background:#0d1017;border:1px solid var(--brd);border-radius:14px;padding:10px 14px;color:#fff;width:100%;font-size:14px}
.list{flex:1;overflow-y:auto;padding:8px 10px}
.chat-item{display:flex;align-items:center;gap:12px;padding:11px 12px;border-radius:18px;cursor:pointer;margin-bottom:4px;border:1px solid transparent}
.chat-item:hover{background:rgba(255,255,255,.03)}
.chat-item.act{background:linear-gradient(135deg,rgba(251,191,36,.12),rgba(255,255,255,.03));border-color:rgba(251,191,36,.28)}
.ava{width:46px;height:46px;border-radius:16px;background:linear-gradient(135deg,#1e2433,#11151f);border:1px solid rgba(255,255,255,.12);color:#fff;font-weight:800;font-size:17px;display:flex;align-items:center;justify-content:center;flex-shrink:0;position:relative}
.chat-item.act .ava{background:var(--gold);color:#050608;border:none}
.dot{position:absolute;bottom:-2px;right:-2px;width:11px;height:11px;border-radius:50%;background:var(--grn);border:2px solid #090b10}
.main{flex:1;display:flex;flex-direction:column;position:relative}
.feed{flex:1;padding:16px 16px 92px;overflow-y:auto;display:flex;flex-direction:column;gap:8px}
.msg{background:var(--card);border:1px solid var(--brd);padding:10px 14px;border-radius:20px;border-bottom-left-radius:5px;max-width:78%;align-self:flex-start;font-size:14.5px;line-height:1.42;word-break:break-word;animation:pop .18s ease-out}
@keyframes pop{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.msg.me{background:linear-gradient(135deg,#262114,#1a1710);border-color:rgba(251,191,36,.32);border-bottom-left-radius:20px;border-bottom-right-radius:5px;align-self:flex-end}
.msg-head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:3px}
.msg b{font-size:11.5px;color:var(--au);font-weight:700}
.msg.me b{display:none}
.reply-tag{border-left:2px solid var(--au);padding-left:8px;margin-bottom:5px;font-size:12px;color:#a1a1aa;background:rgba(255,255,255,.03);border-radius:0 6px 6px 0;padding-top:2px;padding-bottom:2px}
.reacts{display:flex;gap:4px;margin-top:5px;flex-wrap:wrap}
.r-pill{font-size:11px;padding:2px 7px;border-radius:10px;background:rgba(255,255,255,.06);border:1px solid var(--brd);cursor:pointer}
.meta{font-size:10px;color:var(--mut);text-align:right;margin-top:4px}
.dock{position:absolute;bottom:0;left:0;right:0;padding:8px 12px calc(12px + env(safe-area-inset-bottom));background:linear-gradient(to top,#030407 60%,transparent)}
.reply-bar{background:var(--card2);border:1px solid rgba(251,191,36,.3);border-bottom:none;border-radius:16px 16px 0 0;padding:7px 14px;font-size:12px;color:#d4d4d8;display:flex;justify-content:space-between;align-items:center}
.bar{background:rgba(19,23,33,.94);backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);border:1px solid rgba(255,255,255,.12);border-radius:24px;padding:5px 6px 5px 16px;display:flex;gap:8px;align-items:center;box-shadow:0 16px 40px rgba(0,0,0,.75)}
.bar.with-reply{border-radius:0 0 24px 24px}
.bar input{flex:1;background:transparent;color:#fff;padding:8px 0}
.send{width:38px;height:38px;border-radius:50%;background:var(--gold);color:#050608;font-weight:900;cursor:pointer;flex-shrink:0;display:flex;align-items:center;justify-content:center}
.back{display:none;margin-right:8px}
@media(max-width:768px){
  .side{width:100%}
  .main{width:100%;display:none}
  body.open .side{display:none}
  body.open .main{display:flex}
  .back{display:flex}
}
</style>
</head>
<body>

<div class="app">
  <div class="side">
    <div class="top">
      <div class="title-grp" onclick="setProfile()" title="Нажмите, чтобы изменить имя или облако">
        <span id="meTitle">СВОИ</span>
        <span class="badge" id="syncTag">OLED PRO</span>
      </div>
      <div style="display:flex;gap:6px">
        <button id="newChatBtn" class="ico-btn" title="Новый чат">+</button>
        <button id="cfgBtn" class="ico-btn" title="Имя и Облако">⚙</button>
      </div>
    </div>
    <div class="search-box"><input id="searchInp" placeholder="Поиск диалогов..."></div>
    <div class="list" id="chatList"></div>
  </div>

  <div class="main">
    <div class="top">
      <div style="display:flex;align-items:center">
        <button id="backBtn" class="ico-btn back">←</button>
        <div class="ava" id="headAva" style="width:38px;height:38px;border-radius:13px;font-size:15px;margin-right:10px">С</div>
        <div>
          <div id="headName" style="font-size:15px;font-weight:700">Общий круг</div>
          <div style="font-size:11px;color:var(--grn);font-weight:600">● в сети</div>
        </div>
      </div>
    </div>

    <div class="feed" id="feed"></div>

    <div class="dock">
      <div id="replyBar" class="reply-bar hide">
        <span id="replyTxt" style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis"></span>
        <button id="cancelReply" style="background:none;color:var(--au);font-weight:800;cursor:pointer;padding-left:10px">✕</button>
      </div>
      <form class="bar" id="form">
        <input id="msgInp" placeholder="Написать сообщение..." autocomplete="off">
        <button type="submit" class="send">↑</button>
      </form>
    </div>
  </div>
</div>

<script>
const DEFAULT_CHATS = [
  { id: 'c1', name: 'Общий круг', ava: 'С', on: 1 },
  { id: 'c2', name: 'Семья', ava: '♥', on: 1 },
  { id: 'c3', name: 'Близкие', ava: '⚡', on: 0 },
  { id: 'c4', name: 'Заметки', ava: '✦', on: 0 }
];

let db = JSON.parse(localStorage.getItem('svoi_direct')) || {
  u: 'Алексей',
  fb: '',
  act: 'c1',
  chats: DEFAULT_CHATS,
  m: {
    c1: [{ u: 'Максим', t: 'Добро пожаловать в СВОИ! Теперь вход мгновенный 🔥', tm: '09:50', r: ['🔥'] }]
  }
};
let replyTo = null;
const $ = id => document.getElementById(id);
const save = () => localStorage.setItem('svoi_direct', JSON.stringify(db));

function renderChats(q = '') {
  $('chatList').innerHTML = db.chats
    .filter(c => c.name.toLowerCase().includes(q.toLowerCase()))
    .map(c => {
      const arr = db.m[c.id] || [];
      const last = arr.length ? arr[arr.length - 1].t : 'Начните диалог...';
      return `<div class="chat-item ${db.act===c.id?'act':''}" onclick="openChat('${c.id}')">
        <div class="ava">${c.ava}${c.on?'<span class="dot"></span>':''}</div>
        <div style="min-width:0;flex:1">
          <div style="font-weight:700;font-size:14.5px;margin-bottom:3px">${c.name}</div>
          <div style="font-size:12.5px;color:var(--mut);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${last}</div>
        </div>
      </div>`;
    }).join('');
}

function renderFeed() {
  const arr = db.m[db.act] || [];
  $('feed').innerHTML = arr.map((x, idx) => {
    const me = x.u === db.u;
    const rep = x.rep ? `<div class="reply-tag">${x.rep}</div>` : '';
    const rList = (x.r || []).map(e => `<span class="r-pill" onclick="toggleReact(${idx},'${e}')">${e}</span>`).join('');
    return `<div class="msg ${me?'me':''}" ondblclick="toggleReact(${idx},'🔥')">
      <div class="msg-head"><b>${x.u}</b><span onclick="setReply(${idx})" style="font-size:11px;color:var(--mut);cursor:pointer">↩</span></div>
      ${rep}${x.t}
      <div class="reacts">${rList}<span class="r-pill" onclick="toggleReact(${idx},'❤️')">+</span></div>
      <div class="meta">${x.tm || ''} ${me?'<span style="color:var(--au)">✓✓</span>':''}</div>
    </div>`;
  }).join('');
  $('feed').scrollTop = 999999;
}

window.openChat = id => {
  db.act = id;
  const c = db.chats.find(x => x.id === id);
  if (!c) return;
  $('headName').textContent = c.name;
  $('headAva').textContent = c.ava;
  document.body.classList.add('open');
  save();
  renderChats($('searchInp').value);
  renderFeed();
  pull();
};

window.setReply = idx => {
  const m = (db.m[db.act] || [])[idx];
  if (!m) return;
  replyTo = `${m.u}: ${m.t}`;
  $('replyTxt').textContent = '↪ ' + replyTo;
  $('replyBar').classList.remove('hide');
  $('form').classList.add('with-reply');
  $('msgInp').focus();
};

window.toggleReact = (idx, emo) => {
  const m = (db.m[db.act] || [])[idx];
