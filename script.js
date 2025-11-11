document.addEventListener('DOMContentLoaded', () => {
  // ---------- UTIL ----------
  const $ = (id) => document.getElementById(id);
  const show = (el) => el && el.classList.remove('hidden');
  const hide = (el) => el && el.classList.add('hidden');
  const text = (el, v) => { if (el) el.textContent = v; };
  const safe = (s) => (s || '').toString().trim();
  const sample = (arr) => arr[Math.floor(Math.random() * arr.length)];

  // toast + copy
  const toastHost = $('toast');
  function toast(msg, type='success'){
    if (!toastHost) return;
    toastHost.textContent = msg;
    toastHost.className = `toast ${type}`;
    toastHost.classList.remove('hidden');
    clearTimeout(toastHost._t);
    toastHost._t = setTimeout(()=> toastHost.classList.add('hidden'), 1600);
  }
  async function copyText(txt){
    try { await navigator.clipboard.writeText(txt); toast('Copied!', 'success'); }
    catch { toast('Copy failed', 'error'); }
  }

  // ---------- GLOBAL NAV ----------
  const navLocal = $('navLocal');
  const navOnline = $('navOnline');
  navLocal && navLocal.addEventListener('click', () => { show($('screen-mode')); hide($('screen-online')); hide($('screen-reveal-local')); setTab('local'); });
  navOnline && navOnline.addEventListener('click', () => { show($('screen-mode')); hide($('screen-online')); hide($('screen-reveal-local')); setTab('online'); });

  // ---------- TABS ----------
  const tabLocal = $('tabLocal');
  const tabOnline = $('tabOnline');
  const panelLocal = $('panelLocal');
  const panelOnline = $('panelOnline');
  function setTab(which){
    const isLocal = (which === 'local');
    tabLocal.classList.toggle('active', isLocal);
    tabOnline.classList.toggle('active', !isLocal);
    panelLocal.classList.toggle('hidden', !isLocal);
    panelOnline.classList.toggle('hidden', isLocal);
  }
  tabLocal && tabLocal.addEventListener('click', () => setTab('local'));
  tabOnline && tabOnline.addEventListener('click', () => setTab('online'));
  setTab('local');

  // ---------- WORDS ----------
  const WORD_BANK = {
    movies: ["Inception","Titanic","The Matrix","Avatar","The Godfather","Interstellar","The Dark Knight","Parasite","Jurassic Park","Gladiator","Frozen","Toy Story","Breaking Bad","Friends","Stranger Things","Game of Thrones","The Avengers","Spider-Man","Forrest Gump","La La Land","The Conjuring","It","Coco","Up","The Office","Sherlock","Black Panther","Dune","Oppenheimer","Barbie"],
    celebrities: ["Taylor Swift","Dwayne Johnson","Beyoncé","Rihanna","Lionel Messi","Cristiano Ronaldo","Zendaya","Tom Holland","Ariana Grande","Billie Eilish","Keanu Reeves","Leonardo DiCaprio","Emma Watson","Robert Downey Jr.","Selena Gomez","Drake","Ed Sheeran","Lady Gaga","Shah Rukh Khan","Chris Hemsworth","Angelina Jolie","Tom Cruise","Kim Kardashian","Kylie Jenner","Jennifer Lawrence","Will Smith","Ryan Reynolds","Margot Robbie","Amitabh Bachchan","Virat Kohli"],
    brands: ["Apple","Samsung","Nike","Adidas","Coca-Cola","Pepsi","Google","Microsoft","Amazon","Tesla","Toyota","Honda","Sony","Netflix","Disney","Starbucks","McDonald's","KFC","IKEA","H&M","Zara","Louis Vuitton","Gucci","Intel","AMD","NVIDIA","Xiaomi","Huawei","Slack","Zoom"]
  };
  const pickWord = (cat) => (WORD_BANK[cat] && WORD_BANK[cat].length) ? sample(WORD_BANK[cat]) : 'Placeholder';

  // ---------- CONFETTI ----------
  function confettiBlast(n=80){
    const host = $('confetti'); if (!host) return;
    for (let i=0;i<n;i++){
      const s = document.createElement('span');
      s.className = 'confetti';
      const x = Math.random() * window.innerWidth;
      s.style.left = `${x}px`;
      s.style.setProperty('--x', `${(Math.random()*40-20)}px`);
      s.style.background = ['#6ea8fe','#7ef0c5','#ff6b6b','#ffd166','#b794f4'][Math.floor(Math.random()*5)];
      s.style.animationDelay = `${Math.random()*0.3}s`;
      host.appendChild(s);
      setTimeout(()=> host.removeChild(s), 1800);
    }
  }

  // ---------- PASS & PLAY ----------
  const L = {
    category: $('categoryLocal'),
    input: $('playerLocalInput'),
    addBtn: $('addLocalBtn'),
    clearBtn: $('clearLocalBtn'),
    list: $('playersLocalList'),
    hint: $('playerLocalHint'),
    startBtn: $('startLocalBtn'),
    screenMode: $('screen-mode'),
    screenReveal: $('screen-reveal-local'),
    badgeText: $('badgeTextLocal'),
    playerName: $('playerLocalDisplay'),
    cover: $('coverLocal'),
    revealBtn: $('revealLocalBtn'),
    wordView: $('wordLocalView'),
    wordText: $('wordLocalText'),
    hideBtn: $('hideLocalBtn'),
    end: $('endLocal'),
    nextRoundBtn: $('nextLocalRoundBtn'),
    backBtn: $('backToModeBtn1'),
  };
  let playersLocal = [], curIdxLocal = 0, imposterLocal = null, commonLocal = "", roundLocal = 1;

  function renderLocalPlayers(){
    L.list.innerHTML = "";
    playersLocal.forEach((p,i)=>{
      const el = document.createElement('div');
      el.className = 'pill';
      el.innerHTML = `<b>${i+1}.</b> <span>${p}</span> <button title="Remove" aria-label="Remove ${p}">✕</button>`;
      el.querySelector('button').onclick = () => { playersLocal.splice(i,1); renderLocalPlayers(); renderLocalHint(); };
      L.list.appendChild(el);
    });
    renderLocalHint();
  }
  function renderLocalHint(){ text(L.hint, `${playersLocal.length} player${playersLocal.length===1?'':'s'} added`); }
  function validateLocal(){ return playersLocal.length >= 3 && playersLocal.length <= 10; }
  function renderLocalHeader(){ text(L.playerName, playersLocal[curIdxLocal] || '—'); }
  function startLocal(newRound=false){
    if (!validateLocal()) { alert('Please add between 3 and 10 players.'); return; }
    if (!newRound) roundLocal = 1; else roundLocal += 1;
    curIdxLocal = 0; imposterLocal = Math.floor(Math.random()*playersLocal.length);
    commonLocal = pickWord(L.category.value);
    hide(L.screenMode); show(L.screenReveal);
    hide(L.end); show(L.cover); hide(L.wordView);
    text(L.badgeText, `Round ${roundLocal}`); renderLocalHeader();
  }
  function revealLocal(){
    const isImp = (curIdxLocal === imposterLocal);
    hide(L.cover); show(L.wordView);
    text(L.wordText, isImp ? "You're the Imposter" : commonLocal);
  }
  function nextLocal(){
    hide(L.wordView);
    setTimeout(()=>{
      curIdxLocal++;
      if (curIdxLocal >= playersLocal.length) { hide(L.cover); show(L.end); confettiBlast(); }
      else { show(L.cover); renderLocalHeader(); }
    },80);
  }
  L.addBtn.addEventListener('click', ()=>{ const n = safe(L.input.value); if (!n) return; if (playersLocal.length >= 10){ alert('Maximum 10 players.'); return; } playersLocal.push(n); L.input.value=''; renderLocalPlayers(); });
  L.input.addEventListener('keydown', (e)=>{ if (e.key === 'Enter') L.addBtn.click(); });
  L.clearBtn.addEventListener('click', ()=>{ if (playersLocal.length===0) return; if (confirm('Remove all players?')) { playersLocal = []; renderLocalPlayers(); }});
  L.startBtn.addEventListener('click', ()=> startLocal(false));
  L.revealBtn.addEventListener('click', revealLocal);
  L.hideBtn.addEventListener('click', nextLocal);
  L.nextRoundBtn.addEventListener('click', ()=> startLocal(true));
  L.backBtn.addEventListener('click', ()=>{ show(L.screenMode); hide(L.screenReveal); setTab('local'); });
  renderLocalPlayers();

  // ---------- ONLINE (Firebase) ----------
  const O = {
    name: $('onlineName'),
    createBtn: $('createRoomBtn'),
    joinCode: $('joinCode'),
    joinBtn: $('joinRoomBtn'),
    screenMode: $('screen-mode'),
    screenOnline: $('screen-online'),
    roomCodeLabel: $('roomCodeLabel'),
    selfNameLabel: $('selfNameLabel'),
    hostBadge: $('hostBadge'),
    leaveBtn: $('leaveRoomBtn'),
    backBtn: $('backToModeBtn2'),
    lobby: $('onlineLobby'),
    players: $('onlinePlayers'),
    count: $('onlineCount'),
    category: $('categoryOnline'),
    startBtn: $('startOnlineBtn'),
    round: $('onlineRound'),
    roundBadgeText: $('badgeTextOnline'),
    currentTurnName: $('currentTurnName'),
    revealCover: $('onlineRevealCover'),
    revealBtn: $('revealOnlineBtn'),
    wordView: $('onlineWordView'),
    wordText: $('onlineWordText'),
    passBtn: $('passTurnBtn'),
    endView: $('onlineEnd'),
    newRoundBtn: $('onlineNewRoundBtn'),
    endSessionBtn: $('endSessionBtn'),
    turnOrderList: $('turnOrderList'),
    fbStatus: $('fbStatus'),
  };
  let fbApp=null, db=null, isFirebaseReady=false;
  let selfId = localStorage.getItem('imposter_self_id') || `p_${Math.random().toString(36).slice(2,10)}`;
  localStorage.setItem('imposter_self_id', selfId);
  let roomCode=null, unsubRoom=null, currentSnapshot=null;

  // Hardcoded config so guests don't paste
  const HARDCODED_CONFIG = {
    apiKey: "AIzaSyAGtUFlKqhjH9q13FxFtXKxvveQSGwJusQ",
    authDomain: "guess-who-a07e7.firebaseapp.com",
    databaseURL: "https://guess-who-a07e7-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "guess-who-a07e7",
    storageBucket: "guess-who-a07e7.firebasestorage.app",
    messagingSenderId: "429891085431",
    appId: "1:429891085431:web:624e6c04e784c241169272",
    measurementId: "G-P0090Q7885"
  };

  (async () => {
    try {
      await loadScript('https://www.gstatic.com/firebasejs/9.22.2/firebase-app-compat.js');
      await loadScript('https://www.gstatic.com/firebasejs/9.22.2/firebase-database-compat.js');
      fbApp = window.firebase.initializeApp(HARDCODED_CONFIG);
      db = window.firebase.database();
      isFirebaseReady = true;
      text(O.fbStatus, 'Firebase: initialized ✅ (auto)');
    } catch (e) {
      console.warn('Firebase init failed', e);
      text(O.fbStatus, 'Firebase: failed to initialize');
    }
  })();

  function loadScript(src){
    return new Promise((res, rej) => {
      const s = document.createElement('script');
      s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s);
    });
  }
  function genRoomCode(){
    const letters='ABCDEFGHJKLMNPQRSTUVWXYZ';
    let s=''; for (let i=0; i<5; i++) s += letters[Math.floor(Math.random()*letters.length)];
    return s;
  }
  function buildShareLink(code){
    const url = new URL(window.location.href);
    url.searchParams.set('room', code);
    return url.toString();
  }

  function enterRoomUI(name){
    hide(O.screenMode); show(O.screenOnline);
    text(O.roomCodeLabel, roomCode || '—');
    text(O.selfNameLabel, name || '—');

    // Fill share link + buttons
    const link = buildShareLink(roomCode);
    const shareInput = $('shareLink'); if (shareInput) shareInput.value = link;
    const copyBtn = $('copyLinkBtn'); copyBtn && (copyBtn.onclick = ()=> copyText(link));
    const shareBtn = $('nativeShareBtn');
    if (shareBtn){
      shareBtn.onclick = async ()=>{
        if (navigator.share){
          try { await navigator.share({ title: 'Join my Guess Who room', text: 'Tap to join:', url: link }); }
          catch {}
        } else {
          copyText(link);
        }
      };
    }
  }

  function subscribeRoom(){
    if (unsubRoom) return;
    const ref = db.ref(`rooms/${roomCode}`);
    ref.on('value', snap => {
      currentSnapshot = snap.val() || {};

      // If I was kicked, leave to home
      if (currentSnapshot.players && !currentSnapshot.players[selfId]) {
        toast('You were removed from the room', 'error');
        leaveRoom(true);
        return;
      }
      renderRoom(currentSnapshot);
    });
    unsubRoom = () => ref.off('value');
  }

  function renderRoom(state){
    if (!state) return;

    // LOBBY
    if (state.state === 'lobby') {
      show(O.lobby); hide(O.round);

      // players list
      O.players.innerHTML = '';
      const entries = state.players ? Object.entries(state.players) : [];
      entries.sort((a,b)=> (a[1]?.name||'').localeCompare(b[1]?.name||'')); // stable order
      const players = entries.map(([id, p]) => ({ id, ...(p||{}) }));

      players.forEach((p,i)=>{
        const el=document.createElement('div');
        el.className='pill';
        const amHost = (state.hostId === selfId);
        const canKick = amHost && p.id !== state.hostId;
        el.innerHTML = `
          <b>${i+1}.</b>
          <span>${p.name || 'Player'}</span>
          ${state.hostId===p.id ? '<span class="badge">Host</span>' : ''}
          ${canKick ? '<button class="kick-btn" title="Kick">🗑️</button>' : ''}
        `;
        if (canKick) {
          const kb = el.querySelector('.kick-btn');
          kb.onclick = async ()=>{
            if (!confirm(`Remove ${p.name || 'this player'} from the room?`)) return;
            try { await db.ref(`rooms/${roomCode}/players/${p.id}`).remove(); toast('Player removed','success'); }
            catch { toast('Failed to remove','error'); }
          };
        }
        O.players.appendChild(el);
      });
      text(O.count, `${players.length} player${players.length===1?'':'s'}`);

      // host gating
      const amHost = (state.hostId === selfId);
      O.hostBadge.classList.toggle('hidden', !amHost);
      O.startBtn.disabled = !(amHost && players.length>=3 && players.length<=10);
    }

    // REVEAL
    if (state.state === 'reveal') {
      hide(O.lobby); show(O.round);
      text(O.roundBadgeText, `Round ${state.round||1}`);

      O.turnOrderList.innerHTML = '';
      (state.turnOrder||[]).forEach((id, idx) => {
        const p = state.players[id];
        const el = document.createElement('div');
        el.className = 'pill';
        el.innerHTML = `${idx+1}. ${p ? p.name : '?'} ${idx===state.currentIndex ? '<b>◀ current</b>' : ''}`;
        O.turnOrderList.appendChild(el);
      });

      const currentId = (state.turnOrder||[])[state.currentIndex];
      const currentName = state.players[currentId] ? state.players[currentId].name : '—';
      text(O.currentTurnName, currentName);

      const isMyTurn = (currentId === selfId);
      O.revealBtn.disabled = !isMyTurn;
      O.revealCover.classList.toggle('hidden', !isMyTurn);
      hide(O.wordView); hide(O.endView);
    }

    // ENDED
    if (state.state === 'ended') {
      hide(O.lobby); show(O.round);
      show(O.endView); hide(O.revealCover); hide(O.wordView);
      confettiBlast();
    }
  }

  // Host-only actions (server-checked)
  async function createRoom(){
    if (!isFirebaseReady) { toast('Initializing… try again', 'error'); return; }
    const name = safe(O.name.value) || 'Player';
    roomCode = genRoomCode();
    await db.ref(`rooms/${roomCode}`).set({
      createdAt: Date.now(),
      hostId: selfId,
      state: 'lobby',
      round: 0,
      category: 'movies',
      currentIndex: 0
    });
    await db.ref(`rooms/${roomCode}/players/${selfId}`).set({ name });
    enterRoomUI(name);
    subscribeRoom();
  }
  async function joinRoom(){
    if (!isFirebaseReady) { toast('Initializing… try again', 'error'); return; }
    const name = safe(O.name.value) || 'Player';
    roomCode = safe(O.joinCode.value).toUpperCase();
    if (!roomCode) { toast('Enter a room code', 'error'); return; }
    const snap = await db.ref(`rooms/${roomCode}/state`).get();
    if (!snap.exists()) { toast('Room not found', 'error'); return; }
    await db.ref(`rooms/${roomCode}/players/${selfId}`).set({ name });
    enterRoomUI(name);
    subscribeRoom();
  }
  async function startOnline(){
    const snap = await db.ref(`rooms/${roomCode}`).get();
    const state = snap.val();
    if (!state) { toast('Room not found', 'error'); return; }
    if (state.hostId !== selfId) { toast('Only the host can start', 'error'); return; }
    const players = state.players ? Object.entries(state.players).map(([id,p]) => ({id, ...p})) : [];
    if (players.length < 3 || players.length > 10) { toast('Need 3–10 players', 'error'); return; }

    const turnOrder = players.map(p => p.id);
    const impIdx = Math.floor(Math.random()*turnOrder.length);
    const commonWord = pickWord(O.category.value);

    const assignments = {};
    turnOrder.forEach((id,idx) => { assignments[id] = (idx===impIdx) ? "You're the Imposter" : commonWord; });

    await db.ref(`rooms/${roomCode}`).update({
      state: 'reveal',
      round: (state.round || 0) + 1,
      category: O.category.value,
      currentIndex: 0,
      turnOrder,
      commonWord,
      imposterIndex: impIdx,
      assignments
    });
  }
  async function revealOnline(){
    const st = currentSnapshot; if (!st || st.state!=='reveal') return;
    const currentId = st.turnOrder[st.currentIndex];
    if (currentId !== selfId) { toast("Not your turn yet", 'error'); return; }
    const myAssign = st.assignments ? st.assignments[selfId] : null;
    if (!myAssign) { toast('Assignment not ready', 'error'); return; }
    hide(O.revealCover); show(O.wordView);
    text(O.wordText, myAssign);
  }
  async function passTurn(){
    const st = currentSnapshot; if (!st || st.state!=='reveal') return;
    const currentId = st.turnOrder[st.currentIndex];
    if (currentId !== selfId) { toast('Only current player can pass', 'error'); return; }
    const nextIndex = st.currentIndex + 1;
    const isEnd = nextIndex >= st.turnOrder.length;
    if (isEnd) { await db.ref(`rooms/${roomCode}`).update({ state: 'ended' }); }
    else { await db.ref(`rooms/${roomCode}/currentIndex`).set(nextIndex); }
    hide(O.wordView);
  }
  async function newRoundOnline(){
    const st = currentSnapshot; if (!st) return;
    if (st.hostId !== selfId) { toast('Only the host can start a new round', 'error'); return; }
    const players = st.players ? Object.keys(st.players) : [];
    if (players.length < 3) { toast('Need 3+ players', 'error'); return; }
    const turnOrder = players;
    const impIdx = Math.floor(Math.random()*turnOrder.length);
    const commonWord = pickWord(st.category || 'movies');
    const assignments = Object.fromEntries(turnOrder.map((id,idx)=>[id,(idx===impIdx)?"You're the Imposter":commonWord]));
    await db.ref(`rooms/${roomCode}`).update({
      state:'reveal', round:(st.round||0)+1, currentIndex:0, turnOrder, commonWord, imposterIndex:impIdx, assignments
    });
  }
  async function endSession(){
    const st = currentSnapshot; if (!st) return;
    if (st.hostId !== selfId) { await db.ref(`rooms/${roomCode}/state`).set('lobby'); return; }
    await db.ref(`rooms/${roomCode}`).update({ state:'lobby' });
  }
  async function leaveRoom(silent=false){
    try { if (roomCode) await db.ref(`rooms/${roomCode}/players/${selfId}`).remove(); } catch {}
    if (unsubRoom) unsubRoom(); unsubRoom = null; currentSnapshot = null; roomCode = null;
    hide(O.screenOnline); show(O.screenMode); setTab('online');
    if (!silent) toast('Left room');
  }

  // wire online
  O.createBtn.addEventListener('click', ()=> isFirebaseReady ? createRoom() : toast('Initializing… try again', 'error'));
  O.joinBtn.addEventListener('click',   ()=> isFirebaseReady ? joinRoom() : toast('Initializing… try again', 'error'));
  O.startBtn.addEventListener('click', startOnline);
  O.revealBtn.addEventListener('click', revealOnline);
  O.passBtn.addEventListener('click', passTurn);
  O.newRoundBtn.addEventListener('click', newRoundOnline);
  O.endSessionBtn.addEventListener('click', endSession);
  O.leaveBtn.addEventListener('click', ()=> leaveRoom(false));
  O.backBtn.addEventListener('click', ()=>{ hide(O.screenOnline); show(O.screenMode); setTab('online'); });

  // Deep link: ?room=CODE
  try {
    const params = new URLSearchParams(location.search);
    const r = params.get('room');
    if (r) { show($('screen-mode')); setTab('online'); O.joinCode.value = r.toUpperCase(); O.joinCode.focus(); }
  } catch {}

  // Room code click-to-copy → toast
  $('roomCodeLabel') && $('roomCodeLabel').addEventListener('click', async ()=>{
    if (!roomCode) return; copyText(roomCode);
  });
});
