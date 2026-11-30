"""生成宝贝学习乐园的自然语音音频（微软 Edge 神经语音）。

运行：.venv/bin/python scripts/gen_audio.py
依赖：pip install edge-tts
"""
import asyncio
import json
import os
import subprocess

import edge_tts

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'assets', 'audio')
os.makedirs(OUT, exist_ok=True)

DATA = json.loads(subprocess.check_output([
    'node', '-e',
    "global.window={};require('./js/data.js');console.log(JSON.stringify(window.DATA))",
], cwd=ROOT).decode('utf-8'))

EN_VOICE = 'en-US-JennyNeural'
ZH_VOICE = 'zh-CN-XiaoxiaoNeural'
TASKS = []

for letter in DATA['LETTERS']:
    TASKS.append((f"letter_{letter['up']}", f"{letter['up']}. {letter['word']}.", EN_VOICE, '-10%'))

for i, cn in enumerate(DATA['CN_NUM']):
    TASKS.append((f'num_{i}', cn, ZH_VOICE, '-5%'))

for poem in DATA['POEMS']:
    TASKS.append((f"poem_{poem['id']}_all", ''.join(l['t'] for l in poem['lines']), ZH_VOICE, '-18%'))
    for idx, line in enumerate(poem['lines']):
        TASKS.append((f"poem_{poem['id']}_l{idx}", line['t'], ZH_VOICE, '-18%'))


async def synth(name, text, voice, rate):
    path = os.path.join(OUT, name + '.mp3')
    if os.path.exists(path) and os.path.getsize(path) > 1000:
        return f'跳过 {name}'
    for attempt in range(3):
        try:
            await edge_tts.Communicate(text, voice, rate=rate).save(path)
            return f'生成 {name}'
        except Exception as exc:
            if attempt == 2:
                return f'失败 {name}: {exc}'
            await asyncio.sleep(2)


async def main():
    sem = asyncio.Semaphore(5)

    async def run(item):
        async with sem:
            return await synth(*item)

    results = await asyncio.gather(*(run(t) for t in TASKS))
    for line in results:
        print(line)
    print(f'共 {len(results)} 个音频，失败 {sum(1 for r in results if r.startswith("失败"))} 个')


if __name__ == '__main__':
    asyncio.run(main())
