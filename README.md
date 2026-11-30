# 宝贝学习乐园 🏎️

玩具汽车主题的 4 岁小朋友快乐学习工作台，纯静态网页，无需构建工具。
赛道蓝灰底 + 赛车红、警车蓝、工程黄、薄荷绿、火焰橙，PC 侧边栏 / 移动端底部 Tab 导航。

## 功能模块
- 字母乐园：26 个字母卡片发音（Web Speech API）+ 大小写配对游戏
- 古诗花园：8 首经典幼儿古诗，逐字拼音标注 + 全文/逐句朗读
- 数字王国：0-20 数字认知、10 以内加减法随机出题、数数小游戏
- 逻辑挑战：找规律、图形配对、排序等题目（每题 3-4 个选项）
- 闯关冒险：5 关综合题、通关解锁汽车
- 汽车图鉴：14 辆玩具汽车，完成任务逐步解锁，带全屏解锁动画与特效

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

## 语音方案
默认使用「自然语音」：字母、数字、古诗由微软 Edge 神经语音提前生成 MP3（87 个文件，约 1.4MB），
手机端直接播放，声音自然且不依赖浏览器自带 TTS；随机题目和音频加载失败时回退到系统朗读。
在首页「温馨提示」卡片里可切换为「系统朗读」（不下载音频）。

重新生成音频：
```bash
python3 -m venv .venv && .venv/bin/pip install edge-tts
.venv/bin/python scripts/gen_audio.py
```

## 说明
- 按钮最小点击区域 44px，适配小手操作
- PC 端左侧边栏导航，移动端底部 Tab
- 朗读依赖浏览器 Web Speech API，建议使用 Chrome / Edge / Safari
