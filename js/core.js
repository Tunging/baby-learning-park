/* 宝贝学习乐园 - 核心：存储、语音、音效、反馈 */
(function () {
  const KEY = 'baby-learning-park-v1';
  const defaults = {
    stars: 0,
    sound: true,
    voice: 'natural',
    badges: [],
    cars: [],
    levels: {},
    stats: {
      mathCorrect: 0,
      countCorrect: 0,
      logicCorrect: 0,
      matchWins: 0,
      readPoems: []
    }
  };

  let state;
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    state = Object.assign(JSON.parse(JSON.stringify(defaults)), saved || {});
    state.stats = Object.assign(JSON.parse(JSON.stringify(defaults.stats)), saved && saved.stats || {});
    state.badges = Array.isArray(state.badges) ? state.badges : [];
    state.cars = Array.isArray(state.cars) ? state.cars : [];
    state.levels = state.levels || {};
    if (!Array.isArray(state.stats.readPoems)) state.stats.readPoems = [];
  } catch (e) {
    state = JSON.parse(JSON.stringify(defaults));
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* 隐私模式下忽略 */ }
  }

  const Store = {
    get state() { return state; },
    save,
    addStar(n) {
      n = n || 1;
      state.stars += n;
      save();
      checkRewards();
      App.refreshStars();
    },
    addStat(name, n) {
      state.stats[name] = (state.stats[name] || 0) + (n == null ? 1 : n);
      save();
      checkRewards();
    },
    markPoem(id) {
      if (state.stats.readPoems.indexOf(id) === -1) {
        state.stats.readPoems.push(id);
        save();
        checkRewards();
      }
    },
    setLevel(id, stars) {
      const old = state.levels[id] || 0;
      if (stars > old) {
        state.levels[id] = stars;
        save();
        checkRewards();
      }
    },
    setVoice(mode) {
      state.voice = mode;
      save();
    },
    reset() {
      state = JSON.parse(JSON.stringify(defaults));
      revealQueue.length = 0;
      revealing = false;
      const box = document.getElementById('carReveal');
      if (box) box.classList.remove('show');
      save();
      App.refreshStars();
    }
  };

  function checkBadges() {
    const s = state.stats;
    const levels = state.levels;
    const cond = {
      first: (levels[1] || 0) >= 1,
      letters: s.matchWins >= 1,
      poems: s.readPoems.length >= 8,
      math: s.mathCorrect >= 10,
      logic: s.logicCorrect >= 10,
      perfect: Object.keys(levels).some(k => levels[k] >= 3),
      hero: [1, 2, 3, 4, 5].every(k => (levels[k] || 0) >= 1),
      stars: state.stars >= 30
    };
    const fresh = [];
    DATA.BADGES.forEach(b => {
      if (cond[b.id] && state.badges.indexOf(b.id) === -1) {
        state.badges.push(b.id);
        fresh.push(b);
      }
    });
    if (fresh.length) {
      save();
      sfx('badge');
      confetti(26);
      setTimeout(() => toast('🎉 解锁新徽章：' + fresh.map(b => b.name).join('、'), 3200), 180);
    }
  }

  function checkRewards() {
    checkBadges();
    checkCars();
  }

  const revealQueue = [];
  let revealing = false;

  function checkCars() {
    const fresh = DATA.CARS.filter(c => c.check(state) && state.cars.indexOf(c.id) === -1);
    if (!fresh.length) return;
    fresh.forEach(c => state.cars.push(c.id));
    save();
    sfx('unlock');
    confetti(34);
    fresh.forEach(c => revealQueue.push(c));
    if (!revealing) showNextCar();
  }

  function showNextCar() {
    if (!revealQueue.length) { revealing = false; return; }
    revealing = true;
    const car = revealQueue.shift();
    const box = document.getElementById('carReveal');
    if (!box) { revealing = false; return; }
    box.querySelector('.reveal-car').textContent = car.emoji;
    box.querySelector('.reveal-name').textContent = car.name;
    box.querySelector('.reveal-desc').textContent = car.condition;
    box.querySelector('.reveal-count').textContent = state.cars.length + ' / ' + DATA.CARS.length;
    box.classList.remove('show');
    void box.offsetWidth;
    box.classList.add('show');
    const close = () => {
      box.classList.remove('show');
      document.getElementById('revealClose').removeEventListener('click', close);
      setTimeout(showNextCar, 350);
    };
    document.getElementById('revealClose').addEventListener('click', close);
  }

  /* ---------- 语音 ---------- */
  let voices = [];
  function loadVoices() { try { voices = speechSynthesis.getVoices() || []; } catch (e) { voices = []; } }
  if (window.speechSynthesis) {
    loadVoices();
    speechSynthesis.onvoiceschanged = loadVoices;
  }

  const audioCache = new Map();
  let currentAudio = null;

  function pauseAudio() {
    if (currentAudio) {
      currentAudio.pause();
      currentAudio.currentTime = 0;
      currentAudio = null;
    }
  }

  function getAudio(key) {
    if (!audioCache.has(key)) {
      const a = new Audio('assets/audio/' + key + '.mp3');
      a.preload = 'auto';
      audioCache.set(key, a);
    }
    return audioCache.get(key);
  }

  /* 固定内容优先播放预生成的神经语音，失败时回退系统朗读 */
  function say(key, text, lang, rate) {
    if (!state.sound) { toast('🔇 声音已关闭，点右上角小喇叭打开哦'); return; }
    if (state.voice === 'natural' && key) {
      pauseAudio();
      try { speechSynthesis.cancel(); } catch (e) {}
      const a = getAudio(key);
      currentAudio = a;
      a.playbackRate = rate ? (rate < 0.7 ? 0.85 : (rate > 0.9 ? 1.1 : 1)) : 1;
      a.onended = () => { if (currentAudio === a) currentAudio = null; };
      const p = a.play();
      if (p && p.catch) {
        p.catch(() => { if (currentAudio === a) { currentAudio = null; speak(text, lang, rate); } });
      }
      return;
    }
    speak(text, lang, rate);
  }

  function pickVoice(lang) {
    if (!voices.length) loadVoices();
    const prefix = lang.split('-')[0].toLowerCase();
    const same = voices.filter(v => (v.lang || '').toLowerCase().replace('_', '-').indexOf(prefix) === 0);
    if (!same.length) return null;
    const priority = [/natural/i, /xiaoxiao/i, /xiaoyi/i, /yunxi/i, /meijia/i, /tingting/i, /huihui/i, /google/i, /samantha/i, /jenny/i];
    for (const re of priority) {
      const v = same.find(x => re.test(x.name || ''));
      if (v) return v;
    }
    const local = same.filter(v => v.localService);
    return local[0] || same[0];
  }

  function speak(text, lang, rate) {
    if (!state.sound) { toast('🔇 声音已关闭，点右上角小喇叭打开哦'); return; }
    pauseAudio();
    if (!('speechSynthesis' in window)) { toast('这个浏览器暂时不支持朗读哦'); return; }
    try {
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      const v = pickVoice(lang || 'zh-CN');
      if (v) u.voice = v;
      u.lang = lang || 'zh-CN';
      u.rate = rate || (lang && lang.indexOf('en') === 0 ? 0.82 : 0.78);
      u.pitch = 1.15;
      u.volume = 1;
      speechSynthesis.speak(u);
    } catch (e) { toast('朗读出了点小问题，再试一次吧'); }
  }

  function stopSpeak() {
    try { speechSynthesis.cancel(); } catch (e) {}
    pauseAudio();
  }

  /* ---------- 音效 ---------- */
  let audioCtx = null;
  function sfx(type) {
    if (!state.sound) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const notes = {
        click: [[520, 0.05]],
        correct: [[523, 0.09], [659, 0.13]],
        wrong: [[240, 0.2]],
        star: [[784, 0.09], [988, 0.09], [1175, 0.16]],
        badge: [[523, 0.1], [659, 0.1], [784, 0.1], [1047, 0.2]],
        unlock: [[392, 0.08], [523, 0.08], [659, 0.08], [784, 0.1], [1047, 0.24]]
      }[type] || [[520, 0.06]];
      let t = audioCtx.currentTime;
      notes.forEach(([freq, dur]) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type === 'wrong' ? 'triangle' : 'sine';
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(0.16, t + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        osc.connect(gain).connect(audioCtx.destination);
        osc.start(t);
        osc.stop(t + dur + 0.02);
        t += dur * 0.85;
      });
    } catch (e) { /* 忽略音效异常 */ }
  }

  /* ---------- 反馈 ---------- */
  let toastTimer = null;
  function toast(msg, ms) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), ms || 1800);
  }

  function confetti(count, emojis) {
    const layer = document.getElementById('confetti');
    if (!layer) return;
    const bits = emojis || ['⭐', '🚗', '🏎️', '🏁', '🚦', '🎉'];
    for (let i = 0; i < (count || 18); i++) {
      const s = document.createElement('span');
      s.className = 'confetti-piece';
      s.textContent = bits[Math.floor(Math.random() * bits.length)];
      s.style.left = Math.random() * 96 + '%';
      s.style.animationDuration = (1.5 + Math.random() * 1.6) + 's';
      s.style.animationDelay = (Math.random() * 0.5) + 's';
      s.style.fontSize = (20 + Math.random() * 20) + 'px';
      layer.appendChild(s);
      setTimeout(() => s.remove(), 3800);
    }
  }

  /* ---------- 工具 ---------- */
  function rand(a, b) { return Math.floor(Math.random() * (b - a + 1)) + a; }
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function sample(arr, n) { return shuffle(arr).slice(0, n); }
  function opts(correct, others, render) {
    return shuffle([correct].concat(others)).map(v => ({ value: v, label: render ? render(v) : String(v) }));
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  window.Core = { Store, say, speak, stopSpeak, sfx, toast, confetti, rand, pick, shuffle, sample, opts, esc };
})();
