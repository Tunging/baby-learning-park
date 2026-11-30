/* 宝贝学习乐园 - 路由与首页 */
(function () {
  const { Store, speak, stopSpeak, sfx, toast, confetti } = Core;
  const TITLES = {
    home: ['快乐首页', '小车队集合，准备出发！'],
    letters: ['字母乐园', '字母卡车装载着 26 个字母'],
    poems: ['古诗花园', '开着古诗巴士去朗读'],
    numbers: ['数字王国', '数字加油站，出发！'],
    logic: ['逻辑挑战', '聪明小司机，绕过路障'],
    adventure: ['闯关冒险', '冲向终点线，赢取奖杯'],
    garage: ['汽车图鉴', '收集玩具汽车，点亮你的车库']
  };
  const MODULES = [
    { route: 'letters', icon: '🚚', title: '字母乐园', desc: '开字母卡车，点一点 26 个字母听发音，再玩大小写配对！', cls: 'mc-pink', tag: 'ABC' },
    { route: 'poems', icon: '🚙', title: '古诗花园', desc: '坐上古诗巴士，8 首古诗带拼音，点一下就能朗读。', cls: 'mc-blue', tag: '诗词' },
    { route: 'numbers', icon: '🚌', title: '数字王国', desc: '数字加油站：认识 0-20、10 以内加减法和数数游戏。', cls: 'mc-yellow', tag: '数学' },
    { route: 'logic', icon: '🏎️', title: '逻辑挑战', desc: '驾驶思考赛车，找规律、配图形、排顺序，绕过路障！', cls: 'mc-green', tag: '思维' },
    { route: 'adventure', icon: '🏁', title: '闯关冒险', desc: '沿着赛道闯关，解锁更多炫酷的玩具汽车！', cls: 'mc-purple', tag: '冒险' },
    { route: 'garage', icon: '🚗', title: '汽车图鉴', desc: '完成学习任务解锁玩具汽车，看看你的车库收集了多少辆！', cls: 'mc-pink', tag: '收藏' }
  ];

  function refreshStars() {
    document.getElementById('sideStars').textContent = Store.state.stars;
    document.getElementById('topStars').textContent = Store.state.stars;
  }

  function home() {
    const s = Store.state;
    const cleared = Object.keys(s.levels).filter(k => s.levels[k] >= 1).length;
    const hour = new Date().getHours();
    const hello = hour < 11 ? '早上好' : hour < 14 ? '中午好' : hour < 18 ? '下午好' : '晚上好';
    document.getElementById('view').innerHTML = `
      <section class="hero">
        <h2>${hello}，小司机！👋</h2>
        <p>今天想开哪辆小车去学习？选一个站点出发吧！</p>
        <div class="hero-stats">
          <div class="hero-stat">⭐ ${s.stars} 颗星星</div>
          <div class="hero-stat">🚗 ${s.cars.length} / ${DATA.CARS.length} 辆车</div>
          <div class="hero-stat">🏁 通关 ${cleared} / 5</div>
        </div>
      </section>
      <div class="module-grid">${MODULES.map(m => `
        <button class="module-card ${m.cls}" data-route="${m.route}">
          <span class="m-icon">${m.icon}</span>
          <h3>${m.title}</h3>
          <p>${m.desc}</p>
          <span class="m-go">发车出发 →</span>
        </button>`).join('')}</div>
      <div class="home-bottom">
        <div class="card">
          <h2 class="section-title"><span class="emoji">📈</span>我的成长</h2>
          <div class="mini-progress"><span class="pill yellow">徽章</span>
            <div class="progress-track"><div class="progress-fill" style="width:${s.badges.length / 8 * 100}%"></div></div>
            <strong>${s.badges.length}/8</strong></div>
          <div class="mini-progress"><span class="pill pink">关卡</span>
            <div class="progress-track"><div class="progress-fill" style="width:${cleared / 5 * 100}%"></div></div>
            <strong>${cleared}/5</strong></div>
          <div class="mini-progress"><span class="pill blue">汽车</span>
            <div class="progress-track"><div class="progress-fill" style="width:${s.cars.length / DATA.CARS.length * 100}%"></div></div>
            <strong>${s.cars.length}/${DATA.CARS.length}</strong></div>
        </div>
        <div class="card">
          <h2 class="section-title"><span class="emoji">💡</span>温馨提示</h2>
          <p class="hint">每次答对题目、读完古诗、完成配对，都会解锁一辆玩具汽车 🚗！快去「汽车图鉴」看看你收集了多少辆。</p>
          <p class="hint mt16">点一点右上角的 🔊 可以打开或关闭声音。学习进度会自动保存在这台设备上。</p>
          <div class="row mt16">
            <button class="btn small voice-choice ${s.voice === 'natural' ? 'on' : ''}" id="voiceNatural">🎙️ 自然语音（推荐）</button>
            <button class="btn small voice-choice ${s.voice === 'system' ? 'on' : ''}" id="voiceSystem">🔈 系统朗读</button>
          </div>
          <p class="hint" style="margin-top:8px">自然语音像真人老师一样，是提前生成好的高品质声音；系统朗读使用手机自带的声音，无需下载音频。</p>
          <button class="btn small blue mt16" id="resetAll">🧹 重新开始（清空进度）</button>
        </div>
      </div>`;
    document.querySelectorAll('#view [data-route]').forEach(b => b.addEventListener('click', () => go(b.dataset.route)));
    function switchVoice(mode) {
      Store.setVoice(mode);
      sfx('click');
      toast(mode === 'natural' ? '🎙️ 已切换为自然语音' : '🔈 已切换为系统朗读');
      home();
    }
    document.getElementById('voiceNatural').addEventListener('click', () => switchVoice('natural'));
    document.getElementById('voiceSystem').addEventListener('click', () => switchVoice('system'));
    document.getElementById('resetAll').addEventListener('click', () => {
      if (confirm('确定要清空所有星星、徽章和闯关进度吗？')) {
        Store.reset();
        toast('已重新开始，加油哦！');
        home();
      }
    });
  }

  function go(route) {
    if (!TITLES[route]) route = 'home';
    stopSpeak();
    location.hash = '#/' + route;
  }

  function render(route) {
    document.getElementById('pageTitle').textContent = TITLES[route][0];
    document.getElementById('pageSubtitle').textContent = TITLES[route][1];
    document.querySelectorAll('.nav-item, .tab-item').forEach(b => {
      b.classList.toggle('active', b.dataset.route === route);
    });
    refreshStars();
    if (route === 'home') home();
    else if (route === 'letters') Games.letters();
    else if (route === 'poems') Games.poems();
    else if (route === 'numbers') Games.numbers();
    else if (route === 'logic') Games.logic();
    else if (route === 'adventure') Games.adventure();
    else if (route === 'garage') Games.garage();
    window.scrollTo(0, 0);
  }

  function init() {
    document.querySelectorAll('.nav-item, .tab-item').forEach(b => b.addEventListener('click', () => go(b.dataset.route)));
    document.getElementById('brandBtn').addEventListener('click', () => go('home'));
    document.getElementById('homeBtn').addEventListener('click', () => go('home'));
    const soundBtn = document.getElementById('soundBtn');
    function syncSound() {
      soundBtn.textContent = Store.state.sound ? '🔊' : '🔇';
      soundBtn.classList.toggle('muted', !Store.state.sound);
    }
    soundBtn.addEventListener('click', () => {
      Store.state.sound = !Store.state.sound;
      Store.save();
      syncSound();
      if (Store.state.sound) { sfx('click'); toast('🔊 声音打开啦'); }
      else { stopSpeak(); toast('🔇 声音已关闭'); }
    });
    syncSound();
    window.addEventListener('hashchange', () => {
      const r = (location.hash || '').replace('#/', '');
      render(TITLES[r] ? r : 'home');
    });
    const r = (location.hash || '').replace('#/', '');
    render(TITLES[r] ? r : 'home');
  }

  window.App = { go, refreshStars, home };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
