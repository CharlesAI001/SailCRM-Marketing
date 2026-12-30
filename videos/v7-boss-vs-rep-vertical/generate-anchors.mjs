import fs from 'node:fs/promises';
import path from 'node:path';

// Load .env manually without echoing secrets
const envPath = path.resolve(process.cwd(), '.env');
const envText = await fs.readFile(envPath, 'utf8');
const env = {};
for (const line of envText.split('\n')) {
  const trimmed = line.trim();
  if (!trimmed || trimmed.startsWith('#')) continue;
  const idx = trimmed.indexOf('=');
  if (idx === -1) continue;
  const k = trimmed.slice(0, idx).trim();
  const v = trimmed.slice(idx + 1).trim().replace(/^['"]|['"]$/g, '');
  env[k] = v;
}

const ARK_API_KEY = env.ARK_API_KEY;
const ARK_BASE_URL = (env.ARK_BASE_URL || 'https://ark.cn-beijing.volces.com/api/v3').replace(/\/$/, '');
const SEEDREAM_MODEL = env.ARK_SEEDREAM_MODEL || 'doubao-seedream-5-5-261028';

if (!ARK_API_KEY) {
  console.error('Missing ARK_API_KEY in .env');
  process.exit(1);
}

const outDir = path.resolve(process.cwd(), 'videos/v7-boss-vs-rep-vertical/assets/images');
await fs.mkdir(outDir, { recursive: true });

async function generateImage({ name, prompt, refImagePaths = [], size = '1584x2816' }) {
  console.log(`[Seedream] Generating ${name} with model=${SEEDREAM_MODEL}, size=${size}, refs=${refImagePaths.length}...`);
  const body = {
    model: SEEDREAM_MODEL,
    prompt,
    size,
    response_format: 'b64_json',
    watermark: false,
  };

  if (refImagePaths.length > 0) {
    const dataUrls = [];
    for (const p of refImagePaths) {
      const buf = await fs.readFile(p);
      dataUrls.push(`data:image/png;base64,${buf.toString('base64')}`);
    }
    body.image = dataUrls.length === 1 ? dataUrls[0] : dataUrls;
  }

  const res = await fetch(`${ARK_BASE_URL}/images/generations`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${ARK_API_KEY}`,
    },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Seedream failed (${res.status}): ${errText}`);
  }

  const json = await res.json();
  const item = json.data?.[0];
  let imgBuf;
  if (item?.b64_json) {
    imgBuf = Buffer.from(item.b64_json, 'base64');
  } else if (item?.url) {
    const imgRes = await fetch(item.url);
    imgBuf = Buffer.from(await imgRes.arrayBuffer());
  } else {
    throw new Error(`Unexpected response structure for ${name}`);
  }

  const targetPath = path.join(outDir, name);
  await fs.writeFile(targetPath, imgBuf);
  console.log(`[Seedream] Saved ${targetPath} (${(imgBuf.length / 1024).toFixed(1)} KB)`);
  return targetPath;
}

// 1. Master Scene Plate (9:16 vertical conference room)
const scenePath = await generateImage({
  name: 'scene-meeting-room.png',
  prompt:
    '竖屏 9:16 电影级实拍空镜，中国现代外贸公司玻璃会议室内部。深胡桃木长会议桌横向延伸在画面中下部，桌面上放着一台银灰色金属轻薄笔记本电脑（无任何Logo和文字）和一只玻璃水杯。背景是带银色铝合金横百叶窗的磨砂玻璃隔断墙，冷白色自然日光从百叶窗透进来，墙边有一块干净的纯白无字白板，黑色人体工学网布办公椅。35mm 电影镜头，真实写实摄影质感，自然浅景深，画面中绝对没有任何文字、字幕或水印。',
});

// 2. Character A: Boss Wang (locked to the exact room, standing/sitting on LEFT facing RIGHT)
const bossPath = await generateImage({
  name: 'char-boss-wang.png',
  refImagePaths: [scenePath],
  prompt:
    '竖屏 9:16 电影级实拍人物定妆照，参考图中的同一间玻璃百叶窗胡桃木桌会议室环境与光线。画面偏左侧是一位 42 岁中国外贸公司男老板（王总），微胖国字脸，短黑发梳得整齐，戴着一副极具辨识度的黑色半框方形眼镜，身穿深藏青色休闲商务西装外套、内搭深炭灰色翻领Polo衫（不系领带），左手腕戴一块银色钢带手表。他站在胡桃木会议桌左侧，身体与视线微微朝向画面右方，表情威严紧绷、带着老板训话的压迫感。35mm 电影人像，真实皮肤纹理，无塑料感，画面无任何文字或水印。',
});

// 3. Character B: Top Sales Rep Aze (locked to the exact room, positioned on RIGHT facing LEFT)
const repPath = await generateImage({
  name: 'char-rep-aze.png',
  refImagePaths: [scenePath],
  prompt:
    '竖屏 9:16 电影级实拍人物定妆照，参考图中的同一间玻璃百叶窗胡桃木桌会议室环境与光线。画面偏右侧是一位 28 岁中国外贸公司年轻男销冠（阿泽），五官利落精干、下颌线清晰，清爽干净的黑色短碎发，不戴眼镜，身穿合身的纯白色牛津纺衬衫、袖口挽起到小臂，脖子上挂着一条深蓝色工牌挂绳（工牌为纯磨砂空白卡无任何字），面前胡桃木会议桌上放着那台银灰色金属轻薄笔记本电脑。他身体与视线微微朝向画面左方，神情冷静克制、不卑不亢。35mm 电影人像，真实自然摄影质感，画面无任何文字或水印。',
});

// 4. Two-shot Confrontation Reference Frame (combining Scene + Boss Wang + Rep Aze to prove 100% 2-person consistency!)
await generateImage({
  name: 'shot-confrontation-master.png',
  refImagePaths: [scenePath, bossPath, repPath],
  prompt:
    '竖屏 9:16 电影级实拍双人对峙镜头，严格参考图1的玻璃百叶窗胡桃木会议室、图2的戴黑半框眼镜穿深藏青西装微胖男老板、图3的不戴眼镜穿白衬衫挽袖挂蓝绳工牌年轻男销冠。会议桌左侧，老板身体前倾皱眉瞪向右边；会议桌右侧，年轻男销冠站起身，双手扶着桌上的银灰色笔记本电脑正转过来推向老板面前，眼神冷静硬刚。两人外貌服装与参考图完全一致，戏剧张力极强，35mm 实拍质感，画面无任何文字或水印。',
});

console.log('All 4 master consistency plates generated successfully!');
