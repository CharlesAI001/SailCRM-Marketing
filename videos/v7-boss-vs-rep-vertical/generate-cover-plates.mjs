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

const refs = [];
for (const p of [scenePath, bossPath, repPath]) {
  const b = await fs.readFile(p);
  refs.push(`data:image/png;base64,${b.toString('base64')}`);
}

async function genCoverPlate(name, prompt) {
  console.log(`[Seedream Cover] Generating ${name}...`);
  const res = await fetch(`${ARK_BASE_URL}/images/generations`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${ARK_API_KEY}`,
    },
    body: JSON.stringify({
      model: SEEDREAM_MODEL,
      prompt,
      image: refs,
      size: '1584x2816',
      response_format: 'b64_json',
      watermark: false,
    }),
  });
  if (!res.ok) throw new Error(`${name} failed (${res.status}): ${await res.text()}`);
  const j = await res.json();
  const buf = Buffer.from(j.data[0].b64_json, 'base64');
  const out = path.join(imgDir, name);
  await fs.writeFile(out, buf);
  console.log(`[Seedream Cover] Saved ${name} (${(buf.length / 1024).toFixed(0)} KB)`);
}

await Promise.all([
  genCoverPlate(
    'cover-plate-a-meltdown.png',
    '竖屏 9:16 极具喜剧张力的搞笑职场短剧海报摄影，严格参考图1的玻璃百叶窗会议室、图2戴黑半框眼镜穿深藏青西装的42岁微胖男老板、图3穿白衬衫挽袖挂深蓝工牌绳的28岁年轻男销冠。构图采用超强反差的前后景双人同框（人物主体集中在画面中上部，画面下方留出充足桌面空间放标题）：前景偏左是男老板坐在银色笔记本电脑前彻底崩溃变成搞笑表情包——他的黑色半框眼镜滑歪到鼻梁一边，额头满是汗珠，双眼瞪得溜圆，嘴巴张成O型哀嚎，双手抓着自己头顶的头发极度抓狂滑稽；右后方清晰可见年轻男销冠双手捧着一只银色保温杯，微微歪头挑起一边眉毛，嘴角憋着坏笑、一脸“我早提醒过你了”的淡定吃瓜看戏表情。明亮鲜活的喜剧电影打光，高锐度，两人面部五官与参考图完全一致，画面中绝对不要有任何文字、字母或水印。'
  ),
  genCoverPlate(
    'cover-plate-b-cocky.png',
    '竖屏 9:16 极具戏剧反差笑点的职场短剧海报摄影，严格参考图1的玻璃百叶窗会议室、图2戴黑半框眼镜穿深藏青西装的42岁微胖男老板、图3穿白衬衫挽袖挂深蓝工牌绳的28岁年轻男销冠。画面左右近距离对峙同框（人物头部与上半身位于画面中上部，下方留出胡桃木桌面空间）：左侧男老板仰着下巴、推着黑半框眼镜，露出一脸极度狂妄自信又滑稽的歪嘴得意冷笑，伸出一根手指比划“小菜一碟”；右侧年轻男销冠双手把一台银色笔记本电脑直接怼到老板面前，一脸冷静憋笑、眼神仿佛在说“请开始你的表演”。明亮通透喜剧感摄影，高饱和高反差，两人五官穿搭与参考图完全一致，画面中绝对不要有任何文字或水印。'
  ),
]);
