let db = JSON.parse(localStorage.getItem('svoi_v4')) || {
  ok: 0, uid: 'u' + Math.random().toString(36).slice(2, 7), user: '', fb: '', bal: 25000, act: 'c1', ci: 0,
  chats: [
    { id: 'c1', g: 'chats', n: 'Общий круг', a: 'С' },
    { id: 'c2', g: 'chats', n: 'Семья', a: '♥' },
    { id: 'c3', g: 'club', n: '# клуб-своих', a: '#' },
    { id: 'c4', g: 'club', n: '# голосовой-лаунж', a: '🔊' }
  ],
  msgs: {
    c1: [{ u: 'Максим', t: 'Привет! Приложение полностью работает 🔥' }],
    c2: [{ u: 'Анна', t: 'Вечером собираемся!' }],
    c3: [{ u: 'Админ', t: 'Добро пожаловать в клуб!' }],
    c4: [{ u: 'Дмитрий', t: 'Заходите в голос!' }]
  },
  clips: [
    { u: '@dmitry_prim', d: 'Рассвет на побережье Приморья 🌊 #свои', l: 124, bg: 'linear-gradient(155deg,#0f172a,#1d4ed8,#38bdf8)' },
    { u: '@elena_live', d: 'Вечерний эфир со Своими ✨', l: 89, bg: 'linear-gradient(155deg,#3b0764,#be123c,#fb7185)' }
  ],
  live: ['Максим: Привет в эфире! 👋', 'Анна: Супер качество!']
};

const $ = id => document.getElementById(id);
const save = () => localStorage.setItem('svoi_v4', JSON.stringify(db));
const fmt = n => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ₽';

function ui() {
  $('b1').textContent = fmt(db.bal);
  $('b2').textContent = fmt(db.bal);
  $('pName').value = db.user;
  $('pFb').value = db.fb;
}

function tab(t) {
  document.querySelectorAll('.nb').forEach(b => b.classList.remove('act'));
  $('n-' + t).classList.add('act');
  document.querySelectorAll('.scr').forEach(s => s.classList.remove('act'));
  if (t === 'chats' || t === 'club') {
    $('s-chats').classList.add('act');
    document.body.classList.remove('open');
    list(t);
  } else {
    $('s-' + t).classList.add('act');
    document.body.classList.add('open');
    if (t === 'clips') clip();
    if (t === 'live') live();
  }
}

function list(g) {
  const el = $('clist');
  el.innerHTML = '';
  db.chats.filter(c => c.g === g).forEach(c => {
    const d = document.createElement('div');
    d.className = 'ci' + (c.id === db.act ? ' act' : '');
    d.innerHTML = `<div class="ava">${c.a}</div><b>${c.n}</b>`;
    d.onclick = () => {
      db.act = c.id;
      $('cname').textContent = c.n;
      document.body.classList.add('open');
      list(g);
      feed();
      pull();
    };
    el.appendChild(d);
  });
}

function feed() {
  const f = $('feed');
  f.innerHTML = '';
  (db.msgs[db.act] || []).forEach(m => {
    const r = document.createElement('div');
    r.className = 'mr' + (m.uid === db.uid ? ' own' : '');
    r.innerHTML = `<div class="bb"><small style="color:var(--au);font-weight:800">${m.u}</small><div>${m.t}</div></div>`;
    f.appendChild(r);
  });
  f.scrollTop = f.scrollHeight;
}

async function pull() {
  if (!db.fb) return;
  try {
    const r = await fetch(`${db.fb}/svoi/${db.act}.json`);
    const d = await r.json();
    if (d) {
      db.msgs[db.act] = Object.values(d).sort((a, b) => a.ts - b.ts);
      save();
      feed();
    }
  } catch (e) {}
}

function clip() {
  const c = db.clips[db.ci];
  $('ttBox').style.background = c.bg;
  $('ttU').textContent = c.u;
  $('ttD').textContent = c.d;
  $('ttL').textContent = c.l;
}

function live() {
  $('lfeed').innerHTML = db.live.map(x => `<div style="background:rgba(0,0,0,.5);padding:6px 10px;border-radius:10px">${x}</div>`).join('');
}

function start() {
  if (!db.ok) return;
  $('auth').classList.add('hide');
  ui();
  list('chats');
  feed();
  if (db.fb) setInterval(pull, 2500);
}

$('loginBtn').onclick = () => {
  const n = $('rName').value.trim();
  if (!n) return alert('Введите имя!');
  db.user = n;
  db.fb = $('rFb').value.trim().replace(/\/+$/, '');
  db.ok = 1;
  save();
  start();
};

$('n-chats').onclick = () => tab('chats');
$('n-club').onclick = () => tab('club');
$('n-clips').onclick = () => tab('clips');
$('n-live').onclick = () => tab('live');
$('n-prof').onclick = () => tab('prof');
$('backBtn').onclick = () => document.body.classList.remove('open');
$('ttBack').onclick = () => tab('chats');
$('lvBack').onclick = () => tab('chats');
$('prBack').onclick = () => tab('chats');
$('voiceBtn').onclick = () => alert('Вы подключились к голосовой комнате Discord! 🔊');
$('themeBtn').onclick = () => document.body.classList.toggle('light');

$('chatForm').onsubmit = async e => {
  e.preventDefault();
  const t = $('minp').value.trim();
  if (!t) return;
  $('minp').value = '';
  const m = { uid: db.uid, u: db.user, t, ts: Date.now() };
  (db.msgs[db.act] = db.msgs[db.act] || []).push(m);
  save();
  feed();
  if (db.fb) fetch(`${db.fb}/svoi/${db.act}.json`, { method: 'POST', body: JSON.stringify(m) });
};

$('payBtn').onclick = () => {
  const s = parseInt(prompt('Сумма перевода ₽:', '1000'), 10);
  if (!s || s <= 0 || s > db.bal) return alert('Неверная сумма');
  db.bal -= s;
  save();
  ui();
  const m = { uid: db.uid, u: db.user, t: `💸 Перевод Свои Pay: ${fmt(s)}`, ts: Date.now() };
  db.msgs[db.act].push(m);
  save();
  feed();
  if (db.fb) fetch(`${db.fb}/svoi/${db.act}.json`, { method: 'POST', body: JSON.stringify(m) });
};

$('ttNext').onclick = () => { db.ci = (db.ci + 1) % db.clips.length; clip(); };
$('ttLike').onclick = () => { db.clips[db.ci].l++; save(); clip(); };
$('giftBtn').onclick = () => {
  if (db.bal < 50) return alert('Мало средств');
  db.bal -= 50;
  save();
  ui();
  db.live.push(`🎁 ${db.user} отправил 🌹 Розу`);
  live();
};

$('liveForm').onsubmit = e => {
  e.preventDefault();
  const t = $('linp').value.trim();
  if (!t) return;
  $('linp').value = '';
  db.live.push(`${db.user}: ${t}`);
  live();
};

$('topupBtn').onclick = () => { db.bal += 5000; save(); ui(); };
$('saveBtn').onclick = () => {
  db.user = $('pName').value.trim() || db.user;
  db.fb = $('pFb').value.trim().replace(/\/+$/, '');
  save();
  ui();
  alert('Сохранено!');
};
$('outBtn').onclick = () => { db.ok = 0; save(); location.reload(); };

start();
