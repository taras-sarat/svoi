let db = JSON.parse(localStorage.getItem('svoi_pro6')) || {
  uid: 'u' + Math.random().toString(36).slice(2, 7), u: 'Алексей', fb: '', act: 'c1',
  chats: [
    { id: 'c1', g: 'Личные и группы', n: 'Общий круг', a: 'С' },
    { id: 'c2', g: 'Личные и группы', n: 'Семья', a: '♥' },
    { id: 'c3', g: 'Сервер СВОИ (Discord)', n: '# новости-клуба', a: '#', dc: 1 },
    { id: 'c4', g: 'Сервер СВОИ (Discord)', n: '🔊 Лаунж-голос', a: '🔊', dc: 1 }
  ],
  m: { c1: [{ u: 'Максим', t: 'Всё работает! Нажми 🎮 для игры в Дурака 🔥', r: ['🔥'] }] }
};
let rep = null, stream = null, board = Array(9).fill(''), turn = '❌', over = false;
const $ = id => document.getElementById(id);
const save = () => localStorage.setItem('svoi_pro6', JSON.stringify(db));

function drawChats(q = '') {
  let lg = '';
  $('cList').innerHTML = db.chats.filter(c => c.n.toLowerCase().includes(q.toLowerCase())).map(c => {
    const cat = c.g !== lg ? `<div class="cat">${lg = c.g}</div>` : '';
    const arr = db.m[c.id] || [];
    const last = arr.length ? (arr[arr.length - 1].img ? '📷 Фото' : arr[arr.length - 1].t) : 'Открыть чат';
    return `${cat}<div class="ci ${db.act===c.id?'act':''}" onclick="goChat('${c.id}')"><div class="ava ${c.dc?'dc':''}">${c.a}</div><div style="min-width:0;flex:1"><b>${c.n}</b><div style="font-size:12px;color:#8892a4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${last}</div></div></div>`;
  }).join('');
}

function drawFeed() {
  $('feed').innerHTML = (db.m[db.act] || []).map((x, i) => `<div class="msg ${x.u===db.u?'me':''}" ondblclick="react(${i})"><small>${x.u} <span onclick="setRep(${i})" style="color:#94a3b8;cursor:pointer;float:right">↩</span></small>${x.rep?`<div class="rep">${x.rep}</div>`:''}${x.t?`<div>${x.t}</div>`:''}${x.img?`<img src="${x.img}">`:''}${(x.r||[]).length?`<div style="font-size:12px;margin-top:4px">${x.r.join(' ')}</div>`:''}</div>`).join('');
  $('feed').scrollTop = 999999;
}

window.goChat = id => { db.act = id; const c = db.chats.find(x => x.id === id); if (!c) return; $('hName').textContent = c.n; if (id === 'c4') $('vBar').classList.remove('hide'); document.body.classList.add('open'); save(); drawChats($('qInp').value); drawFeed(); pull(); };
window.setRep = i => { const m = db.m[db.act][i]; rep = `${m.u}: ${m.t || 'Фото'}`; $('repTxt').textContent = '↪ ' + rep; $('repBox').classList.remove('hide'); $('mInp').focus(); };
window.react = i => { const m = db.m[db.act][i]; m.r = m.r && m.r.length ? [] : ['🔥']; save(); drawFeed(); };

function push(data) {
  const msg = { u: db.u, rep, r: [], ts: Date.now(), ...data };
  rep = null; $('repBox').classList.add('hide');
  (db.m[db.act] = db.m[db.act] || []).push(msg);
  save(); drawChats($('qInp').value); drawFeed();
  if (db.fb) fetch(`${db.fb}/svoi_${db.act}.json`, { method: 'POST', body: JSON.stringify(msg) });
}

/* === ДУРАК ОНЛАЙН === */
const SUITS = ['♠', '♣', '♥', '♦'], RANKS = ['6','7','8','9','10','В','Д','К','Т'];
let dk = { deck: [], trump: '♠', p1: null, p2: null, h1: [], h2: [], table: [], atk: 1, sel: 0, over: false };

function newDurak() {
  let cards = [];
  SUITS.forEach(s => RANKS.forEach((r, v) => cards.push({ s, r, v, red: s === '♥' || s === '♦' })));
  cards.sort(() => Math.random() - 0.5);
  dk = { deck: cards, trump: cards.s, p1: { id: db.uid, name: db.u }, p2: db.fb ? null : { id: 'bot', name: 'Бот' }, h1: [], h2: [], table: [], atk: 1, sel: 0, over: false };
  dealCards(); saveDurak();
  push({ t: `🃏 ${db.u} создал стол в «Дурака»! Нажмите 🎮 -> «Сесть 2-м»` });
}

function dealCards() {
  const f = dk.atk === 1 ? dk.h1 : dk.h2, s = dk.atk === 1 ? dk.h2 : dk.h1;
  while (f.length < 6 && dk.deck.length) f.push(dk.deck.pop());
  while (s.length < 6 && dk.deck.length) s.push(dk.deck.pop());
  [dk.h1, dk.h2].forEach(h => h.sort((a, b) => ((a.s === dk.trump) - (b.s === dk.trump)) || (a.v - b.v)));
}

function saveDurak() { renderDurak(); if (db.fb) fetch(`${db.fb}/durak_${db.act}.json`, { method: 'PUT', body: JSON.stringify(dk) }); }
const canBeat = (a, d) => (d.s === a.s && d.v > a.v) || (d.s === dk.trump && a.s !== dk.trump);
const myRole = () => (dk.p1 && dk.p1.id === db.uid) ? 1 : ((dk.p2 && dk.p2.id === db.uid) ? 2 : 0);

$('dJoinBtn').onclick = () => {
  if (!dk.p1) return newDurak();
  if (dk.p1.id === db.uid) return alert('Вы уже Игрок 1!');
  dk.p2 = { id: db.uid, name: db.u }; saveDurak();
  push({ t: `🃏 ${db.u} сел вторым за стол в «Дурака»!` });
};

window.selPair = idx => { dk.sel = idx; renderDurak(); };
window.playCard = idx => {
  const r = myRole(); if (dk.over || !r || !dk.p2) return;
  const h = r === 1 ? dk.h1 : dk.h2, c = h[idx];
  if (dk.atk === r) {
    if (dk.table.length >= 6) return;
    if (dk.table.length && !dk.table.flatMap(p => [p.a.v, p.d ? p.d.v : -1]).includes(c.v)) return alert('Подкидывайте только тот же номинал!');
    h.splice(idx, 1); dk.table.push({ a: c, d: null }); dk.sel = dk.table.length - 1;
    checkWin(); saveDurak();
    if (dk.p2.id === 'bot' && !dk.over) setTimeout(() => {
      const p = dk.table.find(x => !x.d), bi = dk.h2.findIndex(x => canBeat(p.a, x));
      if (bi >= 0) p.d = dk.h2.splice(bi, 1);
      else { dk.table.forEach(x => { dk.h2.push(x.a); if (x.d) dk.h2.push(x.d); }); dk.table = []; dealCards(); }
      checkWin(); saveDurak();
    }, 450);
  } else {
    let p = dk.table[dk.sel]; if (!p || p.d) p = dk.table.find(x => !x.d);
    if (!p || !canBeat(p.a, c)) return alert('Эта карта не бьёт!');
    p.d = h.splice(idx, 1);
    const no = dk.table.findIndex(x => !x.d); if (no >= 0) dk.sel = no;
    checkWin(); saveDurak();
    if (dk.p2.id === 'bot' && !dk.over) setTimeout(() => {
      const vals = dk.table.flatMap(x => [x.a.v, x.d ? x.d.v : -1]);
      const ei = dk.h2.findIndex(x => vals.includes(x.v) && x.s !== dk.trump);
      if (ei >= 0 && dk.h1.length) { dk.table.push({ a: dk.h2.splice(ei, 1), d: null }); dk.sel = dk.table.length - 1; }
      else { dk.table = []; dk.atk = 1; dealCards(); }
      checkWin(); saveDurak();
    }, 450);
  }
};

$('dActBtn').onclick = () => {
  const r = myRole(); if (!r || dk.over || !dk.table.length) return;
  if (dk.atk === r) {
    if (dk.table.some(p => !p.d)) return alert('Соперник ещё не отбился!');
    dk.table = []; dk.atk = dk.atk === 1 ? 2 : 1; dealCards(); checkWin(); saveDurak();
    if (dk.p2.id === 'bot' && dk.atk === 2 && !dk.over) setTimeout(() => { dk.table.push({ a: dk.h2.splice(0, 1), d: null }); dk.sel = 0; checkWin(); saveDurak(); }, 450);
  } else {
    const h = r === 1 ? dk.h1 : dk.h2;
    dk.table.forEach(p => { h.push(p.a); if (p.d) h.push(p.d); });
    dk.table = []; dealCards(); checkWin(); saveDurak();
    if (dk.p2.id === 'bot' && dk.atk === 2 && !dk.over) setTimeout(() => { dk.table.push({ a: dk.h2.splice(0, 1), d: null }); checkWin(); saveDurak(); }, 450);
  }
};

function checkWin() {
  if (dk.deck.length) return;
  if (!dk.h1.length) { dk.over = true; push({ t: `🏆 Дурак: Победил ${dk.p1.name}!` }); }
  else if (!dk.h2.length) { dk.over = true; push({ t: `🏆 Дурак: Победил ${dk.p2.name}!` }); }
}

function renderDurak() {
  const r = myRole(), red = dk.trump === '♥' || dk.trump === '♦';
  $('dTrump').innerHTML = `<span style="color:${red?'#f43f5e':'#fff'}">${dk.trump}</span>`;
  $('dDeck').textContent = (dk.deck || []).length;
  const opp = r === 1 ? (dk.h2 || []) : (dk.h1 || []);
  $('dOppInfo').textContent = `${r === 1 ? (dk.p2 ? dk.p2.name : 'Ждём...') : (dk.p1 ? dk.p1.name : 'Игрок 1')}: ${opp.length}`;
  $('dMsg').textContent = dk.over ? 'Игра окончена!' : (!dk.p2 ? 'Ждём 2-го игрока...' : (!r ? 'Нажмите «Сесть 2-м»' : (dk.atk === r ? '⚔️ Ваш ход' : '🛡️ Ваша защита')));
  $('dActBtn').textContent = dk.atk === r ? 'Бито ✓' : 'Взять 📥';
  $('dTable').innerHTML = (dk.table || []).length ? dk.table.map((p, i) => `<div class="d-pair" onclick="selPair(${i})"><div class="card ${p.a.red?'red':''} ${!p.d&&dk.sel===i?'sel':''}"><span>${p.a.r}</span><span>${p.a.s}</span></div>${p.d?`<div class="card def ${p.d.red?'red':''}"><span>${p.d.r}</span><span>${p.d.s}</span></div>`:''}</div>`).join('') : '<small style="color:#4ade80">Стол пуст</small>';
  const h = r === 1 ? (dk.h1 || []) : (r === 2 ? (dk.h2 || []) : []);
  $('dHand').innerHTML = h.map((c, i) => `<div class="card ${c.red?'red':''}" onclick="playCard(${i})"><span>${c.r}</span><span>${c.s}</span></div>`).join('');
}
$('dNewBtn').onclick = newDurak;

async function pull() {
  if (!db.fb) return;
  try {
    const r = await fetch(`${db.fb}/svoi_${db.act}.json`), d = await r.json();
    if (d) { db.m[db.act] = Object.values(d).sort((a, b) => a.ts - b.ts); save(); drawChats($('qInp').value); drawFeed(); }
    const dr = await fetch(`${db.fb}/durak_${db.act}.json`), dd = await dr.json();
    if (dd && dd.p1) { dk = { deck: [], h1: [], h2: [], table: [], ...dd }; renderDurak(); }
  } catch (e) {}
}

function renderTtt(st) {
  $('tttStat').textContent = st || (over ? 'Конец' : `Ход: ${turn}`);
  $('tttGrid').innerHTML = board.map((v, i) => `<div class="cell ${v==='⭕'?'o':''}" onclick="stepTtt(${i})">${v}</div>`).join('');
}
window.stepTtt = i => {
  if (over || board[i]) return; board[i] = turn;
  if ([,,,,,,,].some(w => w.every(k => board[k] === turn))) { over = true; renderTtt(`🏆 Победил ${turn}!`); push({ t: `🏆 Крестики-нолики: победил ${db.u}!` }); }
  else if (!board.includes('')) { over = true; renderTtt('Ничья!'); }
  else { turn = turn === '❌' ? '⭕' : '❌'; renderTtt(); }
};
$('tttReset').onclick = () => { board = Array(9).fill(''); turn = '❌'; over = false; renderTtt(); };
$('gameBtn').onclick = () => { $('gameMod').classList.remove('hide'); if (!dk.p1) newDurak(); else renderDurak(); renderTtt(); pull(); };
$('closeGame').onclick = () => $('gameMod').classList.add('hide');
$('tabDurak').onclick = () => { $('gDurak').classList.remove('hide'); $('gTtt').classList.add('hide'); $('tabDurak').classList.add('gold'); $('tabTtt').classList.remove('gold'); };
