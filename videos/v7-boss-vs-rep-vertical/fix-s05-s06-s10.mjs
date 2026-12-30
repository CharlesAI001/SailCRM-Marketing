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

const FIX_SHOTS = [
  {
    id: 's05-boss-fax-vo',
    duration: 6,
    prompt: `参考图1的玻璃百叶窗胡桃木会议室环境。近景镜头：会议桌左侧的${BOSS_DNA}坐在银灰色笔记本电脑前紧盯屏幕（只拍老板正侧脸与笔记本金属背面），眉头紧锁烦躁敲键盘吐槽，语速适中清晰普通话对白：“不是，开张单子要填三十个必填项？老外哪来的传真号啊？！不填还不让保存？！”口型精准同步，键盘敲击声，无背景音乐，无字幕水印。`,
  },
  {
    id: 's06-boss-wipe-vo',
    duration: 6,
    prompt: `参考图1的玻璃百叶窗胡桃木会议室环境。近景镜头：会议桌左侧的${BOSS_DNA}坐在银灰色笔记本电脑前点了一下鼠标，瞬间瞪大眼睛脸色煞白，双手抱头崩溃大喊，浑厚中年男老板崩溃普通话对白：“我刚填了二十分钟的明细呢？！超时退出连草稿都不存啊？！”句尾留0.5秒抱头绝望表情，口型精准同步，无背景音乐，无字幕水印。`,
  },
  {
    id: 's10-boss-wx-vo',
    duration: 6,
    prompt: `参考图1的玻璃百叶窗胡桃木会议室环境。近景镜头：${BOSS_DNA}坐在办公椅上拿着手机按住微信语音键说话，表情稍微有点尴尬不好意思，先轻咳一声再温和开口，清晰普通话对白：“咳，之前那破软件退了啊，新换的这个不用填传真号也不会清空，你们踏实开单吧。”口型精准同步，无背景音乐，无字幕水印。`,
  },
];

const tasks = {};
for (const shot of FIX_SHOTS) {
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
  console.log(`[Seedance Flash] Submitted fix ${shot.id} -> ${j.id}`);
  await new Promise((r) => setTimeout(r, 800));
}

for (const shot of FIX_SHOTS) {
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
      const voOut = path.join(projectDir, 'assets/vo', `${shot.id}.m4a`);
      execFileSync('ffmpeg', ['-y', '-i', outClean, '-vn', '-c:a', 'aac', '-b:a', '192k', voOut], {
        stdio: 'ignore',
      });
      console.log(`[Seedance Flash] Fixed ${shot.id}!`);
      break;
    } else if (sj.status === 'failed' || sj.status === 'cancelled') {
      throw new Error(`Fix ${shot.id} failed: ${JSON.stringify(sj)}`);
    }
    await new Promise((r) => setTimeout(r, 4000));
  }
}
