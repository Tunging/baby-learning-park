/* 宝贝学习乐园 - 静态数据 */
window.DATA = (function () {
  const LETTERS = [
    { up: 'A', low: 'a', word: 'Apple', zh: '苹果', emoji: '🍎' },
    { up: 'B', low: 'b', word: 'Bear', zh: '小熊', emoji: '🐻' },
    { up: 'C', low: 'c', word: 'Cat', zh: '小猫', emoji: '🐱' },
    { up: 'D', low: 'd', word: 'Dog', zh: '小狗', emoji: '🐶' },
    { up: 'E', low: 'e', word: 'Egg', zh: '鸡蛋', emoji: '🥚' },
    { up: 'F', low: 'f', word: 'Fish', zh: '小鱼', emoji: '🐟' },
    { up: 'G', low: 'g', word: 'Grape', zh: '葡萄', emoji: '🍇' },
    { up: 'H', low: 'h', word: 'Hat', zh: '帽子', emoji: '🎩' },
    { up: 'I', low: 'i', word: 'Ice cream', zh: '冰淇淋', emoji: '🍦' },
    { up: 'J', low: 'j', word: 'Juice', zh: '果汁', emoji: '🧃' },
    { up: 'K', low: 'k', word: 'Kite', zh: '风筝', emoji: '🪁' },
    { up: 'L', low: 'l', word: 'Lion', zh: '狮子', emoji: '🦁' },
    { up: 'M', low: 'm', word: 'Monkey', zh: '猴子', emoji: '🐵' },
    { up: 'N', low: 'n', word: 'Nose', zh: '鼻子', emoji: '👃' },
    { up: 'O', low: 'o', word: 'Orange', zh: '橙子', emoji: '🍊' },
    { up: 'P', low: 'p', word: 'Panda', zh: '熊猫', emoji: '🐼' },
    { up: 'Q', low: 'q', word: 'Queen', zh: '女王', emoji: '👑' },
    { up: 'R', low: 'r', word: 'Rabbit', zh: '兔子', emoji: '🐰' },
    { up: 'S', low: 's', word: 'Sun', zh: '太阳', emoji: '☀️' },
    { up: 'T', low: 't', word: 'Tiger', zh: '老虎', emoji: '🐯' },
    { up: 'U', low: 'u', word: 'Umbrella', zh: '雨伞', emoji: '☂️' },
    { up: 'V', low: 'v', word: 'Van', zh: '小货车', emoji: '🚐' },
    { up: 'W', low: 'w', word: 'Watermelon', zh: '西瓜', emoji: '🍉' },
    { up: 'X', low: 'x', word: 'Xylophone', zh: '木琴', emoji: '🎼' },
    { up: 'Y', low: 'y', word: 'Yoyo', zh: '溜溜球', emoji: '🪀' },
    { up: 'Z', low: 'z', word: 'Zebra', zh: '斑马', emoji: '🦓' }
  ];

  const POEMS = [
    {
      id: 'jys', title: '静夜思', titlePy: 'jìng yè sī', author: '唐 · 李白',
      lines: [
        { t: '床前明月光，', p: ['chuáng', 'qián', 'míng', 'yuè', 'guāng'] },
        { t: '疑是地上霜。', p: ['yí', 'shì', 'dì', 'shàng', 'shuāng'] },
        { t: '举头望明月，', p: ['jǔ', 'tóu', 'wàng', 'míng', 'yuè'] },
        { t: '低头思故乡。', p: ['dī', 'tóu', 'sī', 'gù', 'xiāng'] }
      ]
    },
    {
      id: 'ye', title: '咏鹅', titlePy: 'yǒng é', author: '唐 · 骆宾王',
      lines: [
        { t: '鹅，鹅，鹅，', p: ['é', 'é', 'é'] },
        { t: '曲项向天歌。', p: ['qū', 'xiàng', 'xiàng', 'tiān', 'gē'] },
        { t: '白毛浮绿水，', p: ['bái', 'máo', 'fú', 'lǜ', 'shuǐ'] },
        { t: '红掌拨清波。', p: ['hóng', 'zhǎng', 'bō', 'qīng', 'bō'] }
      ]
    },
    {
      id: 'cx', title: '春晓', titlePy: 'chūn xiǎo', author: '唐 · 孟浩然',
      lines: [
        { t: '春眠不觉晓，', p: ['chūn', 'mián', 'bù', 'jué', 'xiǎo'] },
        { t: '处处闻啼鸟。', p: ['chù', 'chù', 'wén', 'tí', 'niǎo'] },
        { t: '夜来风雨声，', p: ['yè', 'lái', 'fēng', 'yǔ', 'shēng'] },
        { t: '花落知多少。', p: ['huā', 'luò', 'zhī', 'duō', 'shǎo'] }
      ]
    },
    {
      id: 'mn', title: '悯农', titlePy: 'mǐn nóng', author: '唐 · 李绅',
      lines: [
        { t: '锄禾日当午，', p: ['chú', 'hé', 'rì', 'dāng', 'wǔ'] },
        { t: '汗滴禾下土。', p: ['hàn', 'dī', 'hé', 'xià', 'tǔ'] },
        { t: '谁知盘中餐，', p: ['shuí', 'zhī', 'pán', 'zhōng', 'cān'] },
        { t: '粒粒皆辛苦。', p: ['lì', 'lì', 'jiē', 'xīn', 'kǔ'] }
      ]
    },
    {
      id: 'dgql', title: '登鹳雀楼', titlePy: 'dēng guàn què lóu', author: '唐 · 王之涣',
      lines: [
        { t: '白日依山尽，', p: ['bái', 'rì', 'yī', 'shān', 'jìn'] },
        { t: '黄河入海流。', p: ['huáng', 'hé', 'rù', 'hǎi', 'liú'] },
        { t: '欲穷千里目，', p: ['yù', 'qióng', 'qiān', 'lǐ', 'mù'] },
        { t: '更上一层楼。', p: ['gèng', 'shàng', 'yī', 'céng', 'lóu'] }
      ]
    },
    {
      id: 'glyx', title: '古朗月行（节选）', titlePy: 'gǔ lǎng yuè xíng', author: '唐 · 李白',
      lines: [
        { t: '小时不识月，', p: ['xiǎo', 'shí', 'bù', 'shí', 'yuè'] },
        { t: '呼作白玉盘。', p: ['hū', 'zuò', 'bái', 'yù', 'pán'] },
        { t: '又疑瑶台镜，', p: ['yòu', 'yí', 'yáo', 'tái', 'jìng'] },
        { t: '飞在青云端。', p: ['fēi', 'zài', 'qīng', 'yún', 'duān'] }
      ]
    },
    {
      id: 'jx', title: '江雪', titlePy: 'jiāng xuě', author: '唐 · 柳宗元',
      lines: [
        { t: '千山鸟飞绝，', p: ['qiān', 'shān', 'niǎo', 'fēi', 'jué'] },
        { t: '万径人踪灭。', p: ['wàn', 'jìng', 'rén', 'zōng', 'miè'] },
        { t: '孤舟蓑笠翁，', p: ['gū', 'zhōu', 'suō', 'lì', 'wēng'] },
        { t: '独钓寒江雪。', p: ['dú', 'diào', 'hán', 'jiāng', 'xuě'] }
      ]
    },
    {
      id: 'hua', title: '画', titlePy: 'huà', author: '唐 · 王维',
      lines: [
        { t: '远看山有色，', p: ['yuǎn', 'kàn', 'shān', 'yǒu', 'sè'] },
        { t: '近听水无声。', p: ['jìn', 'tīng', 'shuǐ', 'wú', 'shēng'] },
        { t: '春去花还在，', p: ['chūn', 'qù', 'huā', 'hái', 'zài'] },
        { t: '人来鸟不惊。', p: ['rén', 'lái', 'niǎo', 'bù', 'jīng'] }
      ]
    }
  ];

  const BADGES = [
    { id: 'first', icon: '🌱', name: '初出茅庐', desc: '完成第 1 关冒险' },
    { id: 'letters', icon: '🔤', name: '字母达人', desc: '完成一次大小写配对' },
    { id: 'poems', icon: '📜', name: '小诗人', desc: '朗读全部 8 首古诗' },
    { id: 'math', icon: '➕', name: '计算小能手', desc: '加减法答对 10 题' },
    { id: 'logic', icon: '🧠', name: '逻辑小侦探', desc: '逻辑挑战答对 10 题' },
    { id: 'perfect', icon: '💎', name: '完美宝贝', desc: '任意一关拿到 3 颗星' },
    { id: 'hero', icon: '🦸', name: '闯关小英雄', desc: '通关全部 5 关冒险' },
    { id: 'stars', icon: '⭐', name: '星星收藏家', desc: '累计获得 30 颗星星' }
  ];

  const LEVELS = [
    { id: 1, name: '起点车站', icon: '🚦', color: 'pink', desc: '认识字母和数字' },
    { id: 2, name: '嘟嘟公路', icon: '🚗', color: 'blue', desc: '数数、找规律' },
    { id: 3, name: '星星赛道', icon: '🛣️', color: 'green', desc: '古诗接龙挑战' },
    { id: 4, name: '云朵隧道', icon: '🚙', color: 'purple', desc: '综合大考验' },
    { id: 5, name: '冠军终点', icon: '🏁', color: 'yellow', desc: '最终大闯关' }
  ];

  const taskCount = s => s.stats.mathCorrect + s.stats.countCorrect + s.stats.logicCorrect +
    s.stats.matchWins + s.stats.readPoems.length + Object.keys(s.levels || {}).length * 5;

  const CARS = [
    { id: 'sedan', name: '红色小轿车', emoji: '🚗', condition: '完成 1 个任务', check: s => taskCount(s) >= 1 },
    { id: 'taxi', name: '黄色出租车', emoji: '🚕', condition: '完成 3 个任务', check: s => taskCount(s) >= 3 },
    { id: 'suv', name: '蓝色越野车', emoji: '🚙', condition: '完成 6 个任务', check: s => taskCount(s) >= 6 },
    { id: 'bus', name: '快乐校车', emoji: '🚌', condition: '完成 10 个任务', check: s => taskCount(s) >= 10 },
    { id: 'van', name: '面包车', emoji: '🚐', condition: '完成 15 个任务', check: s => taskCount(s) >= 15 },
    { id: 'race', name: '字母赛车', emoji: '🏎️', condition: '完成一次大小写配对', check: s => s.stats.matchWins >= 1 },
    { id: 'truck', name: '古诗货车', emoji: '🚚', condition: '朗读 1 首古诗', check: s => s.stats.readPoems.length >= 1 },
    { id: 'fire', name: '消防车', emoji: '🚒', condition: '加减法答对 5 题', check: s => s.stats.mathCorrect >= 5 },
    { id: 'police', name: '警车', emoji: '🚓', condition: '数数答对 5 题', check: s => s.stats.countCorrect >= 5 },
    { id: 'pickup', name: '逻辑皮卡', emoji: '🛻', condition: '逻辑挑战答对 5 题', check: s => s.stats.logicCorrect >= 5 },
    { id: 'ambulance', name: '救护车', emoji: '🚑', condition: '通关第 1 关', check: s => (s.levels[1] || 0) >= 1 },
    { id: 'tractor', name: '农场拖拉机', emoji: '🚜', condition: '通关第 3 关', check: s => (s.levels[3] || 0) >= 1 },
    { id: 'tow', name: '工程拖车', emoji: '🚛', condition: '完成 25 个任务', check: s => taskCount(s) >= 25 },
    { id: 'champion', name: '冠军车队', emoji: '🏆', condition: '通关全部 5 关', check: s => [1, 2, 3, 4, 5].every(k => (s.levels[k] || 0) >= 1) }
  ];

  const CN_NUM = ['零', '一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十'];
  const COUNT_EMOJIS = ['🍎', '🍓', '🐣', '🌸', '⭐', '🐟', '🍇', '🎈', '🐻', '🚗'];

  return { LETTERS, POEMS, BADGES, LEVELS, CARS, CN_NUM, COUNT_EMOJIS };
})();
