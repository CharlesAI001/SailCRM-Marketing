import fs from 'node:fs/promises';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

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
const SEEDANCE_MODEL = env.ARK_SEEDANCE_FLASH_MODEL || 'doubao-seedance-2-5-flash-261115';

const projectDir = path.resolve(process.cwd(), 'videos/v7-boss-vs-rep-vertical');
const sceneJpg = path.join(projectDir, 'assets/images/scene-ref-720.jpg');
const vidDir = path.join(projectDir, 'assets/videos');
const sceneB64 = `data:image/jpeg;base64,${(await fs.readFile(sceneJpg)).toString('base64')}`;

const BOSS_DNA =
  '一位42岁微胖国字脸中国男老板（短黑发梳齐、戴黑色半框方形眼镜、穿深藏青色商务西装外套内搭深炭灰翻领Polo衫、左手腕戴银色钢带手表，固定使用浑厚威严的中年北方男老板普通话嗓音）';
const REP_DNA =
  '一位28岁精干瘦削下颌线清晰的中国年轻男销冠（清爽黑色短碎发、不戴眼镜、穿纯白色牛津纺衬衫挽起袖口至小臂、脖子挂深蓝色工牌挂绳，固定使用干练清亮冷静的青年男声普通话）';

const NEW_SHOTS = [
  {
    id: 's08-lost-deal-live',
    duration: 6,
    prompt: `参考图1的玻璃百叶窗胡桃木会议室环境。竖屏双人中近景镜头：右侧站着的${REP_DNA}低头看了一眼手里刚响了一声提示音的黑色手机，叹了口气抬头看向左侧坐在银灰色笔记本电脑前的${BOSS_DNA}，年轻男销冠平静又无奈地清晰普通话对白：“王总，不用找了，客户刚发消息说太慢，定金已经打给隔壁厂了。”话音落下，左侧男老板握着鼠标的手瞬间僵住，整个人呆若木鸡石化在原地，尴尬沉默一秒。口型精准同步，手机清脆提示音，无背景音乐，无字幕水印。`,
  },
];

const tasks = {};
for (const shot of NEW_SHOTS) {
  const res = await fetch(`${ARK_BASE_URL}/contents/generations/tasks`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${ARK_API_KEY}`,
    },
    body: JSON.stringify({
      model: SEEDANCE_MODEL,
      content: [
        { type: 'text', text: shot.prompt },
        { type: 'image_url', image_url: { url: sceneB64 }, role: 'reference_image' },
      ],
      generate_audio: true,
      ratio: '9:16',
      duration: shot.duration,
      watermark: false,
    }),
  });
  if (!res.ok) throw new Error(`${shot.id} failed: ${await res.text()}`);
  const j = await res.json();
  tasks[shot.id] = j.id;
  console.log(`[Seedance Flash] Submitted ${shot.id} -> ${j.id}`);
}

for (const shot of NEW_SHOTS) {
  const taskId = tasks[shot.id];
  const outRaw = path.join(vidDir, `${shot.id}-raw.mp4`);
  const outClean = path.join(vidDir, `${shot.id}.mp4`);
  while (true) {
    const poll = await fetch(`${ARK_BASE_URL}/contents/generations/tasks/${taskId}`, {
      headers: { Authorization: `Bearer ${ARK_API_KEY}` },
    });
    const sj = await poll.json();
    if (sj.status === 'succeeded') {
      const vBuf = Buffer.from(await (await fetch(sj.content.video_url)).arrayBuffer());
      await fs.writeFile(outRaw, vBuf);
      execFileSync(
        'ffmpeg',
        [
          '-y',
          '-i',
          outRaw,
          '-c:v',
          'libx264',
          '-preset',
          'fast',
          '-crf',
          '18',
          '-r',
          '30',
          '-g',
          '30',
          '-pix_fmt',
          'yuv420p',
          '-c:a',
          'aac',
          '-b:a',
          '192k',
          '-ar',
          '48000',
          outClean,
        ],
        { stdio: 'ignore' }
      );
      await fs.unlink(outRaw).catch(() => {});
      console.log(`[Seedance Flash] Completed ${shot.id}!`);
      break;
    } else if (sj.status === 'failed' || sj.status === 'cancelled') {
      throw new Error(`${shot.id} failed: ${JSON.stringify(sj)}`);
    }
    await new Promise((r) => setTimeout(r, 4000));
  }
}
