# 宝贝学习乐园 🌈

专为 4 岁小朋友设计的快乐学习工作台，纯静态网页，无需构建工具。

## 功能模块
- 字母乐园：26 个字母卡片发音（Web Speech API）+ 大小写配对游戏
- 古诗花园：8 首经典幼儿古诗，逐字拼音标注 + 全文/逐句朗读
- 数字王国：0-20 数字认知、10 以内加减法随机出题、数数小游戏
- 逻辑挑战：找规律、图形配对、排序等题目（每题 3-4 个选项）
- 闯关冒险：5 关综合题、星星奖励、8 枚成就徽章墙

## 本地运行
```bash
python3 -m http.server 8123
# 浏览器打开 http://127.0.0.1:8123
```

## 在线地址
https://tunging.github.io/baby-learning-park/

手机扫码请打开仓库中的 `扫码访问.png`。

## 部署
静态文件直接托管到任意静态站点（GitHub Pages / EdgeOne / CloudBase 等）即可。
当前站点已通过 GitHub Pages 发布，仓库：https://github.com/Tunging/baby-learning-park
所有进度保存在浏览器 localStorage，无需后端。

## 说明
- 按钮最小点击区域 44px，适配小手操作
- PC 端左侧边栏导航，移动端底部 Tab
- 朗读依赖浏览器 Web Speech API，建议使用 Chrome / Edge / Safari
