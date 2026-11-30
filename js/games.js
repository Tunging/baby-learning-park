/* 宝贝学习乐园 - 五大学习模块 */
(function () {
  const { Store, say, speak, stopSpeak, sfx, toast, confetti, rand, pick, shuffle, sample, opts, esc } = Core;
  const CARD_COLORS = ['mc-pink', 'mc-blue', 'mc-yellow', 'mc-green', 'mc-purple'];
  const SHAPES = ['🔺', '🔵', '🟨', '⭐', '🟩', '🟣', '❤️', '🔶', '🟠', '💙'];
  const view = () => document.getElementById('view');

  function mount(html, bind) {
    stopSpeak();
    view().innerHTML = html;
    view().scrollTop = 0;
    if (bind) bind(view());
  }
  function color(i) { return CARD_COLORS[i % CARD_COLORS.length]; }

  /* ================= 通用题目生成器 ================= */
  const QG = {
    math() {
      const isAdd = Math.random() < 0.55;
      let a, b, ans, symbol;
      if (isAdd) { a = rand(0, 9); b = rand(1, 10 - a); ans = a + b; symbol = '+'; }
      else { a = rand(2, 10); b = rand(1, a); ans = a - b; symbol = '−'; }
      const pool = [];
      for (let i = 0; i <= 10; i++) if (i !== ans) pool.push(i);
      return {
        label: '算一算，答案是几？',
        visual: `<div class="q-main">${a} ${symbol} ${b} = ?</div>`,
        options: opts(ans, sample(pool, 3)), answer: ans,
        speakText: `${a} ${isAdd ? '加' : '减'} ${b} 等于几`
      };
    },
    count() {
      const n = rand(1, 10);
      const emoji = pick(DATA.COUNT_EMOJIS);
      const pool = [];
      for (let i = 1; i <= 10; i++) if (i !== n) pool.push(i);
      return {
        label: `数一数，有几个 ${emoji}？`,
        visual: `<div class="q-visual floaty">${Array(n).fill(emoji).join(' ')}</div>`,
        options: opts(n, sample(pool, 3)), answer: n,
        speakText: `数一数，有几个${emoji === '🍎' ? '苹果' : '图案'}`
      };
    },
    logic() {
      const kind = pick(['abab', 'aabb', 'abc', 'number', 'odd', 'sort']);
      if (kind === 'abab' || kind === 'aabb' || kind === 'abc') {
        const items = sample(SHAPES, 3);
        let seq, ans;
        if (kind === 'abab') { seq = [items[0], items[1], items[0], items[1], items[0]]; ans = items[1]; }
        else if (kind === 'aabb') { seq = [items[0], items[0], items[1], items[1], items[0], items[0]]; ans = items[1]; }
        else { seq = [items[0], items[1], items[2], items[0], items[1], items[2]]; ans = items[0]; }
        const others = sample(SHAPES.filter(s => s !== ans), 3);
        return {
          label: '看一看规律，接下来是什么？',
          visual: `<div class="shape-seq">${seq.map(s => `<div class="shape-item">${s}</div>`).join('')}<div class="shape-item mystery">?</div></div>`,
          options: opts(ans, others), answer: ans, speakText: '找规律，接下来是什么'
        };
      }
      if (kind === 'number') {
        const start = rand(1, 12), step = pick([1, 1, 2]);
        const seq = [start, start + step, start + step * 2, start + step * 3];
        const ans = start + step * 4;
        const pool = [];
        for (let i = Math.max(0, ans - 5); i <= ans + 5; i++) if (i !== ans) pool.push(i);
        return {
          label: '数字排队啦，下一个是几？',
          visual: `<div class="shape-seq">${seq.map(n => `<div class="shape-item number">${n}</div>`).join('')}<div class="shape-item mystery">?</div></div>`,
          options: opts(ans, sample(pool, 3)), answer: ans, speakText: '找数字规律，下一个是几'
        };
      }
      if (kind === 'odd') {
        const same = pick(SHAPES);
        const odd = pick(SHAPES.filter(s => s !== same));
        const list = shuffle([same, same, same, odd]);
        return {
          label: '哪一个和其他的不一样？',
          visual: '<div class="hint">仔细看看下面四个图形 👀</div>',
          options: opts(odd, [same, same, same]), answer: odd, speakText: '哪一个不一样'
        };
      }
      const nums = sample([1, 2, 3, 4, 5, 6, 7, 8, 9], 3).sort((a, b) => a - b);
      const asc = Math.random() < 0.5;
      const right = (asc ? nums : nums.slice().reverse()).join(' → ');
      const makeWrong = () => shuffle(nums).join(' → ');
      const wrongs = [];
      while (wrongs.length < 3) { const w = makeWrong(); if (w !== right && wrongs.indexOf(w) === -1) wrongs.push(w); }
      return {
        label: asc ? '哪组数字是从小到大排的？' : '哪组数字是从大到小排的？',
        visual: '<div class="hint">给数字排排队吧 🔢</div>',
        options: opts(right, wrongs), answer: right, smallText: true,
        speakText: asc ? '哪组数字从小到大' : '哪组数字从大到小'
      };
    },
    letter() {
      const l = pick(DATA.LETTERS);
      const upperFirst = Math.random() < 0.5;
      const ans = upperFirst ? l.up : l.low;
      const pool = DATA.LETTERS.filter(x => (upperFirst ? x.up : x.low) !== ans).map(x => upperFirst ? x.up : x.low);
      return {
        label: upperFirst ? `小写字母 ${l.low} 的大写是？` : `大写字母 ${l.up} 的小写是？`,
        visual: `<div class="q-main">${upperFirst ? l.low : l.up}</div>`,
        options: opts(ans, sample(pool, 3)), answer: ans,
        speakText: upperFirst ? `小写字母 ${l.low} 的大写` : `大写字母 ${l.up} 的小写`
      };
    },
    poem() {
      const all = [];
      DATA.POEMS.forEach(p => p.lines.forEach(line => all.push({ text: line.t, poem: p.title })));
      const idx = rand(0, all.length - 3);
      const q = all[idx], ans = all[idx + 1].text;
      const others = sample(all.filter(x => x.text !== ans && x.text !== q.text), 3).map(x => x.text);
      return {
        label: `「${q.text}」的下一句是？`,
        visual: `<div class="hint">想一想《${q.poem}》里的诗句 📖</div>`,
        options: opts(ans, others), answer: ans, smallText: true,
        speakText: q.text + '的下一句是什么'
      };
    }
  };

  /* ================= 通用题目卡片 ================= */
  function questionHTML(q, extra) {
    return `<div class="card question-card">
      <div class="q-label">${esc(q.label)}</div>
      ${q.visual || ''}
      <div class="option-grid">${q.options.map(o =>
        `<button class="option-btn ${q.smallText ? 'small-text' : ''}" data-val="${esc(o.value)}">${esc(o.label)}</button>`
      ).join('')}</div>
      <div class="feedback" id="fb"></div>
      ${extra || ''}
    </div>`;
  }

  function wireQuestion(root, q, handlers) {
    let locked = false;
    root.querySelectorAll('.option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        if (locked) return;
        const fb = root.querySelector('#fb');
        if (btn.dataset.val === String(q.answer)) {
          locked = true;
          btn.classList.add('correct');
          sfx('correct');
          if (fb) { fb.textContent = pick(['太棒啦！🎉', '答对啦！⭐', '真聪明！👏', '好厉害！💖']); fb.className = 'feedback good'; }
          if (handlers.correct) handlers.correct(btn);
        } else {
          btn.classList.add('wrong');
          sfx('wrong');
          if (fb) { fb.textContent = '再想一想哦～'; fb.className = 'feedback bad'; }
          setTimeout(() => btn.classList.remove('wrong'), 600);
          if (handlers.wrong) handlers.wrong(btn);
        }
      });
    });
  }

  /* ================= 1. 字母乐园 ================= */
  function letters(tab) {
    tab = tab || 'cards';
    const active = tab === 'cards' ? 0 : 1;
    mount(`
      <div class="tabs">
        <button class="tab-btn ${active === 0 ? 'active' : ''}" data-tab="cards">🔤 字母卡片</button>
        <button class="tab-btn ${active === 1 ? 'active' : ''}" data-tab="match">🧩 大小写配对</button>
      </div>
      <div id="letterBody"></div>`, root => {
      root.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => letters(b.dataset.tab)));
      if (tab === 'cards') renderLetterCards(root.querySelector('#letterBody'));
      else renderMatchGame(root.querySelector('#letterBody'));
    });
  }

  function renderLetterCards(box) {
    box.innerHTML = `
      <div class="card">
        <h2 class="section-title"><span class="emoji">🚚</span>点一点，听发音</h2>
        <p class="hint">点击卡片，听听字母和单词怎么读。每点一个都能认识一个新朋友！</p>
        <div class="letter-grid mt16">${DATA.LETTERS.map((l, i) => `
          <button class="letter-card ${color(i)}" data-i="${i}">
            <span class="big">${l.up} ${l.low}</span>
            <span class="emoji">${l.emoji}</span>
            <span class="word">${l.word}</span>
          </button>`).join('')}</div>
      </div>`;
    box.querySelectorAll('[data-i]').forEach(btn => {
      btn.addEventListener('click', () => {
        const l = DATA.LETTERS[+btn.dataset.i];
        sfx('click');
        say('letter_' + l.up, `${l.up}. ${l.word}`, 'en-US', 0.8);
        toast(`${l.up} ${l.low} — ${l.emoji} ${l.word}（${l.zh}）`, 2200);
      });
    });
  }

  function renderMatchGame(box) {
    const pool = sample(DATA.LETTERS, 6);
    const ups = shuffle(pool), lows = shuffle(pool);
    let selUp = null, selLow = null, done = {}, matched = 0;
    box.innerHTML = `
      <div class="card">
        <div class="row">
          <h2 class="section-title" style="margin:0"><span class="emoji">🏎️</span>找找好朋友</h2>
          <div class="spacer"></div>
          <span class="pill pink" id="matchScore">已配对 0 / 6</span>
        </div>
        <p class="hint mt16">先点大写字母，再点它的小写好朋友。全部配对成功可以解锁新汽车！</p>
        <div class="match-board mt16">
          <div class="match-col"><div class="match-col-title">大写字母</div>
            ${ups.map(l => `<button class="match-card mc-blue" data-up="${l.up}">${l.up}</button>`).join('')}
          </div>
          <div class="match-col"><div class="match-col-title">小写字母</div>
            ${lows.map(l => `<button class="match-card mc-pink" data-low="${l.up}">${l.low}</button>`).join('')}
          </div>
        </div>
        <div class="row mt24"><button class="btn purple" id="newMatch">🔄 换一组</button></div>
      </div>`;
    const score = box.querySelector('#matchScore');
    function check() {
      if (!selUp || !selLow) return;
      if (selUp.dataset.up === selLow.dataset.low) {
        selUp.classList.add('done'); selLow.classList.add('done');
        done[selUp.dataset.up] = true;
        matched++;
        score.textContent = `已配对 ${matched} / 6`;
        sfx('correct');
        say('letter_' + selUp.dataset.up, selUp.dataset.up, 'en-US', 0.85);
        selUp = null; selLow = null;
        if (matched === 6) {
          Store.addStat('matchWins');
          Store.addStar(3);
          confetti(24);
          toast('🎉 全部配对成功！新汽车即将登场', 3000);
        }
      } else {
        selUp.classList.add('wrong'); selLow.classList.add('wrong');
        sfx('wrong');
        const a = selUp, b = selLow;
        setTimeout(() => { a.classList.remove('wrong', 'selected'); b.classList.remove('wrong', 'selected'); }, 550);
        selUp = null; selLow = null;
      }
    }
    box.querySelectorAll('[data-up]').forEach(btn => btn.addEventListener('click', () => {
      if (btn.classList.contains('done')) return;
      box.querySelectorAll('[data-up]').forEach(b => b.classList.remove('selected'));
      selUp = btn; btn.classList.add('selected'); sfx('click'); check();
    }));
    box.querySelectorAll('[data-low]').forEach(btn => btn.addEventListener('click', () => {
      if (btn.classList.contains('done')) return;
      box.querySelectorAll('[data-low]').forEach(b => b.classList.remove('selected'));
      selLow = btn; btn.classList.add('selected'); sfx('click'); check();
    }));
    box.querySelector('#newMatch').addEventListener('click', () => renderMatchGame(box));
  }

  /* ================= 2. 古诗花园 ================= */
  function poems(id) {
    if (id) return renderPoemDetail(id);
    mount(`
      <div class="card">
        <h2 class="section-title"><span class="emoji">🚙</span>古诗花园</h2>
        <p class="hint">8 首经典幼儿古诗，带着拼音。点开一首，跟着一起读一读吧！</p>
        <div class="poem-grid mt16">${DATA.POEMS.map((p, i) => `
          <button class="poem-card ${color(i)}" data-poem="${p.id}">
            <h3>${p.title}</h3>
            <div class="py">${p.titlePy}</div>
            <div class="author">${p.author}</div>
            <div class="first">${p.lines[0].t}</div>
          </button>`).join('')}</div>
      </div>`, root => {
      root.querySelectorAll('[data-poem]').forEach(b => b.addEventListener('click', () => { sfx('click'); poems(b.dataset.poem); }));
    });
  }

  function rubyLine(line) {
    let i = 0, out = '';
    for (const ch of line.t) {
      if (/[\u4e00-\u9fa5]/.test(ch)) out += `<ruby>${ch}<rt>${line.p[i++] || ''}</rt></ruby>`;
      else out += esc(ch);
    }
    return out;
  }

  function renderPoemDetail(id) {
    const p = DATA.POEMS.find(x => x.id === id);
    if (!p) return poems();
    mount(`
      <div class="row" style="margin-bottom:16px">
        <button class="btn small" id="backPoems">← 返回古诗花园</button>
        <div class="spacer"></div>
        <span class="pill purple">点诗句可以单独朗读</span>
      </div>
      <div class="poem-detail">
        <div class="poem-paper">
          <h2>${p.title}</h2>
          <div class="title-py">${p.titlePy}</div>
          <div class="author">${p.author}</div>
          ${p.lines.map((l, i) => `<div class="ruby-line" data-line="${i}" role="button" tabindex="0">${rubyLine(l)}</div>`).join('')}
        </div>
        <div class="row mt24 center" style="justify-content:center">
          <button class="btn pink" id="readAll">🔊 朗读全诗</button>
          <button class="btn blue" id="readSlow">🐢 慢慢读</button>
        </div>
      </div>`, root => {
      root.querySelector('#backPoems').addEventListener('click', () => poems());
      root.querySelectorAll('[data-line]').forEach(el => {
        const read = () => {
          const idx = +el.dataset.line, l = p.lines[idx];
          sfx('click');
          say('poem_' + p.id + '_l' + idx, l.t, 'zh-CN', 0.72);
        };
        el.addEventListener('click', read);
        el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); read(); } });
      });
      function readAll(rate) {
        const isNew = Store.state.stats.readPoems.indexOf(p.id) === -1;
        Store.markPoem(p.id);
        sfx('click');
        say('poem_' + p.id + '_all', p.title + '。' + p.lines.map(l => l.t).join(''), 'zh-CN', rate);
        if (isNew) { Store.addStar(2); toast('📖 读完一首诗，汽车图鉴有惊喜！', 2400); }
        else toast('跟着一起大声读吧！', 1600);
      }
      root.querySelector('#readAll').addEventListener('click', () => readAll(0.8));
      root.querySelector('#readSlow').addEventListener('click', () => readAll(0.62));
    });
  }

  /* ================= 3. 数字王国 ================= */
  function numbers(tab) {
    tab = tab || 'cards';
    const active = { cards: 0, math: 1, count: 2 }[tab] || 0;
    mount(`
      <div class="tabs">
        <button class="tab-btn ${active === 0 ? 'active' : ''}" data-tab="cards">🔢 认数字</button>
        <button class="tab-btn ${active === 1 ? 'active' : ''}" data-tab="math">➕ 加减法</button>
        <button class="tab-btn ${active === 2 ? 'active' : ''}" data-tab="count">🍎 数一数</button>
      </div>
      <div id="numBody"></div>`, root => {
      root.querySelectorAll('[data-tab]').forEach(b => b.addEventListener('click', () => numbers(b.dataset.tab)));
      if (tab === 'cards') renderNumberCards(root.querySelector('#numBody'));
      else if (tab === 'math') renderNumberQuiz(root.querySelector('#numBody'), 'math');
      else renderNumberQuiz(root.querySelector('#numBody'), 'count');
    });
  }

  function renderNumberCards(box) {
    box.innerHTML = `
      <div class="card">
        <h2 class="section-title"><span class="emoji">🚌</span>0 到 20 的数字朋友</h2>
        <p class="hint">点一点数字，听听它怎么读。10 以内还有小圆点帮你数哦！</p>
        <div class="number-grid mt16">${DATA.CN_NUM.map((cn, n) => `
          <button class="number-card ${color(n)}" data-n="${n}">
            <span>${n}</span>
            <small>${cn}</small>
            ${n <= 10 && n > 0 ? `<span class="dot-row">${Array(Math.min(n, 10)).fill('<i class="dot"></i>').join('')}</span>` : ''}
          </button>`).join('')}</div>
      </div>`;
    box.querySelectorAll('[data-n]').forEach(btn => btn.addEventListener('click', () => {
      const n = +btn.dataset.n;
      sfx('click');
      say('num_' + n, DATA.CN_NUM[n], 'zh-CN', 0.8);
      toast(`${n} — ${DATA.CN_NUM[n]}`, 1400);
    }));
  }

  function renderNumberQuiz(box, kind) {
    let score = 0, total = 0;
    box.innerHTML = `<div class="stat-strip">
        <span class="pill green" id="nScore">答对 0</span>
        <span class="pill blue" id="nTotal">做了 0</span>
        <button class="btn small purple" id="nNew">🔄 新题目</button>
      </div><div id="nQuestion"></div>`;
    const qbox = box.querySelector('#nQuestion');
    function next() {
      const q = kind === 'math' ? QG.math() : QG.count();
      qbox.innerHTML = questionHTML(q);
      wireQuestion(qbox, q, {
        correct: () => {
          score++; total++;
          box.querySelector('#nScore').textContent = `答对 ${score}`;
          box.querySelector('#nTotal').textContent = `做了 ${total}`;
          Store.addStar(1);
          Store.addStat(kind === 'math' ? 'mathCorrect' : 'countCorrect');
          if (kind === 'math' && q.speakText) say('num_' + q.answer, String(q.answer), 'zh-CN', 0.85);
          setTimeout(next, 1100);
        }
      });
    }
    box.querySelector('#nNew').addEventListener('click', next);
    next();
  }

  /* ================= 4. 逻辑挑战 ================= */
  function logic() {
    let score = 0, total = 0;
    mount(`
      <div class="card">
        <div class="row">
          <h2 class="section-title" style="margin:0"><span class="emoji">🏎️</span>动动小脑筋</h2>
          <div class="spacer"></div>
          <span class="pill green" id="lScore">答对 0</span>
          <button class="btn small purple" id="lNew">🔄 换一题</button>
        </div>
        <p class="hint mt16">找规律、认图形、排顺序，每题都有 3~4 个答案，选出你觉得对的那个！</p>
      </div>
      <div class="mt16" id="lQuestion"></div>`, root => {
      const qbox = root.querySelector('#lQuestion');
      function next() {
        const q = QG.logic();
        qbox.innerHTML = questionHTML(q);
        wireQuestion(qbox, q, {
          correct: () => {
            score++; total++;
            root.querySelector('#lScore').textContent = `答对 ${score}`;
            Store.addStar(1);
            Store.addStat('logicCorrect');
            setTimeout(next, 1200);
          }
        });
      }
      root.querySelector('#lNew').addEventListener('click', next);
      next();
    });
  }

  /* ================= 5. 闯关冒险 ================= */
  function adventure() {
    mount(`
      <div class="card">
        <h2 class="section-title"><span class="emoji">🏁</span>闯关冒险</h2>
        <p class="hint">每一关有 5 道题目，答得越准，解锁的玩具汽车越多！通关一关就能解锁下一关。</p>
        <div class="level-grid mt16">${DATA.LEVELS.map((lv, i) => {
          const stars = Store.state.levels[lv.id] || 0;
          const prev = i === 0 ? 1 : (Store.state.levels[DATA.LEVELS[i - 1].id] || 0) >= 1;
          return `<button class="level-card ${prev ? 'mc-' + lv.color : ''} ${prev ? '' : 'locked'}" data-level="${lv.id}" ${prev ? '' : 'disabled'}>
            <span class="level-icon">${prev ? lv.icon : '🔒'}</span>
            <h3>第 ${lv.id} 关 · ${lv.name}</h3>
            <div class="hint">${lv.desc}</div>
            <div class="stars">${stars ? '⭐'.repeat(stars) + '☆'.repeat(3 - stars) : '☆☆☆'}</div>
            <span class="pill ${prev ? 'yellow' : ''}">${prev ? (stars ? '再玩一次' : '开始闯关') : '先通关上一关'}</span>
          </button>`;
        }).join('')}</div>
      </div>
      <div class="card mt16">
        <h2 class="section-title"><span class="emoji">🏅</span>成就徽章墙</h2>
        <p class="hint">完成小任务，收集闪闪发光的徽章吧！已获得 ${Store.state.badges.length} / ${DATA.BADGES.length} 枚。</p>
        <div class="badge-grid mt16">${DATA.BADGES.map(b => {
          const got = Store.state.badges.indexOf(b.id) !== -1;
          return `<div class="badge-item ${got ? 'unlocked' : ''}">
            <div class="badge-icon">${b.icon}</div>
            <div class="badge-name">${got ? b.name : '未解锁'}</div>
            <div class="badge-desc">${b.desc}</div>
          </div>`;
        }).join('')}</div>
      </div>`, root => {
      root.querySelectorAll('[data-level]').forEach(b => b.addEventListener('click', () => { sfx('click'); startLevel(+b.dataset.level); }));
    });
  }

  function startLevel(id) {
    const lv = DATA.LEVELS.find(x => x.id === id);
    const makers = [QG.letter, QG.math, QG.count, QG.logic, QG.poem, QG.logic, QG.math, QG.count];
    const qs = shuffle(makers).slice(0, 5).map(fn => fn());
    let idx = 0, firstTry = 0;
    mount(`
      <div class="card">
        <div class="adventure-hud">
          <button class="btn small" id="quitLevel">← 返回</button>
          <strong>第 ${id} 关 · ${lv.name}</strong>
          <div class="spacer"></div>
          <span class="pill pink" id="levelProgress">第 1 / 5 题</span>
          <span class="pill yellow" id="levelPerfect">全对 0</span>
        </div>
        <div id="levelQuestion"></div>
      </div>`, root => {
      root.querySelector('#quitLevel').addEventListener('click', adventure);
      const qbox = root.querySelector('#levelQuestion');
      function render() {
        const q = qs[idx];
        root.querySelector('#levelProgress').textContent = `第 ${idx + 1} / 5 题`;
        qbox.innerHTML = questionHTML(q);
        let wrongThis = false;
        wireQuestion(qbox, q, {
          correct: () => {
            if (!wrongThis) {
              firstTry++;
              root.querySelector('#levelPerfect').textContent = `全对 ${firstTry}`;
            }
            setTimeout(() => {
              idx++;
              if (idx >= qs.length) finishLevel(id, firstTry);
              else render();
            }, 950);
          },
          wrong: () => { wrongThis = true; }
        });
      }
      render();
    });
  }

  function finishLevel(id, firstTry) {
    const stars = firstTry >= 5 ? 3 : (firstTry >= 3 ? 2 : 1);
    Store.setLevel(id, stars);
    Store.addStar(stars * 2);
    sfx('star');
    confetti(36);
    mount(`
      <div class="card center">
        <div style="font-size:70px" class="floaty">🏆</div>
        <h2 class="section-title" style="justify-content:center">闯关成功！</h2>
        <div style="font-size:54px;letter-spacing:8px">${'⭐'.repeat(stars)}${'☆'.repeat(3 - stars)}</div>
        <p class="hint mt16">第 ${id} 关通关！新的玩具汽车已加入图鉴。${stars === 3 ? '太厉害啦，满分通过！' : '再玩一次可以挑战更多汽车哦～'}</p>
        <div class="row mt24" style="justify-content:center">
          <button class="btn green" id="againLevel">🔄 再玩一次</button>
          <button class="btn pink" id="backLevels">🗺️ 关卡地图</button>
        </div>
      </div>`, root => {
      root.querySelector('#againLevel').addEventListener('click', () => startLevel(id));
      root.querySelector('#backLevels').addEventListener('click', adventure);
    });
  }

  /* ================= 汽车图鉴 ================= */
  function garage() {
    const owned = Store.state.cars;
    mount(`
      <div class="card">
        <div class="row">
          <h2 class="section-title" style="margin:0"><span class="emoji">🚗</span>汽车图鉴</h2>
          <div class="spacer"></div>
          <span class="pill pink">已收集 ${owned.length} / ${DATA.CARS.length} 辆</span>
        </div>
        <p class="hint mt16">完成任务就能解锁新的玩具汽车。灰色的是还没遇到的小车，加油收集吧！</p>
        <div class="garage-grid mt16">${DATA.CARS.map((c, i) => {
          const got = owned.indexOf(c.id) !== -1;
          return `<div class="car-card ${color(i)} ${got ? '' : 'locked'}">
            <div class="car-emoji">${got ? c.emoji : '🔒'}</div>
            <div class="car-name">${got ? c.name : '神秘汽车'}</div>
            <div class="car-condition">${got ? '已解锁 ✓' : c.condition}</div>
          </div>`;
        }).join('')}</div>
        <div class="row mt24"><button class="btn blue" id="garageGo">🚀 去完成任务</button></div>
      </div>`, root => {
        root.querySelector('#garageGo').addEventListener('click', () => App.go('home'));
      });
  }

  window.Games = { letters, poems, numbers, logic, adventure, garage };
})();
