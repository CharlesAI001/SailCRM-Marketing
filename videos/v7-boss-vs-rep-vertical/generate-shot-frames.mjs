import fs from 'node:fs/promises';
import path from 'node:path';

const envText = await fs.readFile(path.resolve(process.cwd(), '.env'), 'utf8');
const env = {};
for (const line of envText.split('\n')) {
  const t = line.trim();
  if (!t || t.startsWith('#')) continue;
  const i = t.indexOf('=');
  if (i !== -1) env[t.slice(0, i).trim()] = t.slice(i + 1).trim().replace(/^['"]|['"]$/g, '');
}

const ARK_API_KEY = env.ARK_API_KEY;
const ARK_BASE_URL = (env.ARK_BASE_URL || 'https://ark.cn-beijing.volces.com/api/v3').replace(/\/$/, '');
const SEEDREAM_MODEL = env.ARK_SEEDREAM_MODEL || 'doubao-seedream-5-5-261028';

const imgDir = path.resolve(process.cwd(), 'videos/v7-boss-vs-rep-vertical/assets/images');
const scenePath = path.join(imgDir, 'scene-meeting-room.png');
const bossPath = path.join(imgDir, 'char-boss-wang.png');
const repPath = path.join(imgDir, 'char-rep-aze.png');

// Copy shot-confrontation-master.png to s04-first.png
await fs.copyFile(path.join(imgDir, 'shot-confrontation-master.png'), path.join(imgDir, 's04-first.png'));

async function genFrame({ name, prompt, refs }) {
  console.log(`[Seedream] Generating ${name}...`);
  const dataUrls = [];
  for (const r of refs) {
    const b = await fs.readFile(r);
    dataUrls.push(`data:image/png;base64,${b.toString('base64')}`);
  }
  const res = await fetch(`${ARK_BASE_URL}/images/generations`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${ARK_API_KEY}`,
    },
    body: JSON.stringify({
      model: SEEDREAM_MODEL,
      prompt,
      image: dataUrls,
      size: '1584x2816',
      response_format: 'b64_json',
      watermark: false,
    }),
  });
  if (!res.ok) throw new Error(`${name} failed (${res.status}): ${await res.text()}`);
  const json = await res.json();
  const item = json.data?.[0];
  const buf = item?.b64_json
    ? Buffer.from(item.b64_json, 'base64')
    : Buffer.from(await (await fetch(item.url)).arrayBuffer());
  const outPath = path.join(imgDir, name);
  await fs.writeFile(outPath, buf);
  console.log(`[Seedream] Saved ${name} (${(buf.length / 1024).toFixed(0)} KB)`);
}

await Promise.all([
  genFrame({
    name: 's01-first.png',
    refs: [scenePath, bossPath],
    prompt:
      '竖屏 9:16 电影级实拍画面，严格参考图1的玻璃百叶窗胡桃木会议室和图2戴黑半框眼镜穿深藏青西装内搭深灰Polo衫的42岁微胖男老板。会议桌左侧，男老板身体前倾，右手重重拍在胡桃木会议桌上（手边散落着两张无字白色表格纸），表情暴怒威严，正张嘴朝着画面右前方的下属训话怒吼；画面右下角前景虚化处有一名穿浅色衬衫员工低头紧握拳头的背影肩部。35mm 电影镜头，高戏剧冲突张力，无任何文字或水印。',
  }),
  genFrame({
    name: 's02-first.png',
    refs: [scenePath, repPath],
    prompt:
      '竖屏 9:16 电影级实拍中近景，严格参考图1的玻璃百叶窗胡桃木会议室和图2不戴眼镜穿白衬衫挽袖挂深蓝工牌绳的28岁年轻男销冠。会议桌右侧，年轻男销冠坐在银灰色笔记本电脑前，眉头微蹙、眼神坚定冷静地抬头看向画面左前方的老板据理力争；他右手边的胡桃木桌面上平放着一部黑色智能手机。35mm 电影镜头，自然景深，人物面部五官与图2完全一致，无任何文字或水印。',
  }),
  genFrame({
    name: 's07-first.png',
    refs: [scenePath, bossPath, repPath],
    prompt:
      '竖屏 9:16 电影级实拍喜剧冲突画面，严格参考图1的玻璃百叶窗会议室、图2戴黑半框眼镜穿深藏青西装的微胖男老板、图3穿白衬衫挂蓝绳工牌的年轻男销冠。会议桌左侧，男老板坐在椅子上对着面前那台银灰色笔记本电脑（电脑屏幕朝向左侧老板，镜头只拍到笔记本金属背面和侧面，看不到屏幕内容），老板额头冒汗、表情极度抓狂崩溃，左手烦躁地扶着半框眼镜，右手死死抓着无线鼠标猛点；右后方背景微微虚化处，年轻男销冠双手抱胸淡定站着旁观。35mm 实拍质感，无任何文字或水印。',
  }),
  genFrame({
    name: 's09-first.png',
    refs: [scenePath, bossPath, repPath],
    prompt:
      '竖屏 9:16 电影级实拍反转高潮画面，严格参考图1的玻璃百叶窗会议室、图2戴黑半框眼镜穿深藏青西装的微胖男老板、图3穿白衬衫挂蓝绳工牌的年轻男销冠。会议桌左侧，男老板脸色涨红暴怒，左手举着黑色手机贴在耳边大声咆哮退货，右手握拳砸在桌面上；右侧后景处，年轻男销冠一脸淡定从容地端起一只银色保温杯喝水，深藏功与名。两人长相穿搭与参考图完全一致，35mm 电影摄影质感，无任何文字或水印。',
  }),
]);

console.log('All 5 shot first-frames ready!');
