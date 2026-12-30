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
const scenePng = path.join(projectDir, 'assets/images/scene-meeting-room.png');
const sceneJpg = path.join(projectDir, 'assets/images/scene-ref-720.jpg');
const vidDir = path.join(projectDir, 'assets/videos');
const tasksCachePath = path.join(vidDir, 'clips-tasks.json');
await fs.mkdir(vidDir, { recursive: true });

// Compress scene reference to lightweight 720x1280 JPEG (~90 KB) to avoid HTTP/2 stream burst
execFileSync('ffmpeg', ['-y', '-i', scenePng, '-vf', 'scale=720:1280', '-q:v', '3', sceneJpg], { stdio: 'ignore' });
const sceneB64 = `data:image/jpeg;base64,${(await fs.readFile(sceneJpg)).toString('base64')}`;

let savedTasks = { 's01-boss-slam': 'cgt-20261229004456-f03md' };
try {
  savedTasks = { ...savedTasks, ...JSON.parse(await fs.readFile(tasksCachePath, 'utf8')) };
} catch {}

const BOSS_DNA =
  '一位42岁微胖国字脸中国男老板（短黑发梳齐、戴黑色半框方形眼镜、穿深藏青色商务西装外套内搭深炭灰翻领Polo衫、左手腕戴银色钢带手表，固定使用浑厚威严的中年北方男老板普通话嗓音）';
const REP_DNA =
  '一位28岁精干瘦削下颌线清晰的中国年轻男销冠（清爽黑色短碎发、不戴眼镜、穿纯白色牛津纺衬衫挽起袖口至小臂、脖子挂深蓝色工牌挂绳，固定使用干练清亮冷静的青年男声普通话）';

const SHOTS = [
  {
    id: 's01-boss-slam',
    duration: 6,
    prompt: `参考图1的玻璃百叶窗胡桃木会议室环境。固定中近景微推镜头：会议桌左侧，${BOSS_DNA}猛地一巴掌拍在胡桃木会议桌上，指着右前方下属暴怒训斥，清晰普通话对白：“花十几万买系统是摆设吗？！谁不走系统开单，提成全部清零！”口型精准同步，真实拍桌巨响，无背景音乐，无字幕水印。`,
  },
  {
    id: 's02-rep-pushback',
    duration: 5,
    prompt: `参考图1的玻璃百叶窗胡桃木会议室环境。中近景镜头：会议桌右侧，${REP_DNA}坐在银灰色金属笔记本电脑前，眉头微蹙抬头朝左前方老板冷静硬刚，清晰干练普通话对白：“王总，不是我们不用，这破系统真开不出单，客户根本等不起！”话音刚落桌上手边的黑色手机突然震动亮起，他低头看手机。口型精准同步，无背景音乐，无字幕水印。`,
  },
  {
    id: 's04-push-laptop',
    duration: 8,
    prompt: `参考图1的玻璃百叶窗胡桃木会议室环境。竖屏双人对峙中景镜头：会议桌右侧的${REP_DNA}站起身，双手把桌上的银灰色笔记本电脑旋转推到左侧坐着的${BOSS_DNA}面前，年轻男销冠冷静有力地说：“正好美国客户限时半小时打定金！这单提成我不要了，您亲自开出来我天天睡公司！”左侧男老板冷笑一声接过电脑握住鼠标傲慢地说：“开张单能有多难？看好了！”口型精准同步，真实推电脑桌面摩擦声，无背景音乐，无字幕水印。`,
  },
  {
    id: 's05-boss-fax-vo',
    duration: 6,
    prompt: `参考图1的玻璃百叶窗胡桃木会议室环境。特写会议桌左侧的${BOSS_DNA}坐在银灰色笔记本电脑前紧盯屏幕（镜头只拍老板正侧脸与笔记本金属背面），眉头拧成疙瘩，烦躁敲击键盘抓狂吐槽，浑厚中年男老板急躁普通话对白：“不是，开个单还得先建商机？这都哪年了老外哪来的传真号啊？！不填还不让保存？！”口型精准同步，键盘敲击声，无背景音乐，无字幕水印。`,
  },
  {
    id: 's06-boss-wipe-vo',
    duration: 5,
    prompt: `参考图1的玻璃百叶窗胡桃木会议室环境。特写会议桌左侧的${BOSS_DNA}坐在银灰色笔记本电脑前点下鼠标，突然瞳孔地震脸色煞白，双手抱头崩溃破音大喊，浑厚中年男老板崩溃颤抖普通话对白：“我刚填了二十分钟的明细呢？！超时退出连个草稿都不存啊？！”口型精准同步，无背景音乐，无字幕水印。`,
  },
  {
    id: 's07-boss-meltdown',
    duration: 6,
    prompt: `参考图1的玻璃百叶窗胡桃木会议室环境。中近景镜头：会议桌左侧的${BOSS_DNA}满头大汗，左手烦躁扶着黑半框眼镜，右手死死砸着鼠标对着银色笔记本电脑背面气急败坏咆哮：“我是老板！我自己批我自己的单子还要走三级审批？！入口藏哪儿去了？！”右后方背景虚化处，${REP_DNA}双手抱胸淡定站着旁观。口型精准同步，猛点鼠标咔咔声，无背景音乐，无字幕水印。`,
  },
  {
    id: 's09-boss-refund',
    duration: 6,
    prompt: `参考图1的玻璃百叶窗胡桃木会议室环境。反转高潮中近景镜头：会议桌左侧的${BOSS_DNA}脸色涨红，左手举着黑色手机贴在耳边火山爆发般咆哮退货，右手握拳砸桌：“喂行政吗？！去查查谁买的这破软件，立刻给我退了！！这是来断我财路的！！”右侧后景处，${REP_DNA}一脸淡定端起银色保温杯喝了一口水。口型精准同步，无背景音乐，无字幕水印。`,
  },
];

// Step 1: Submit sequentially with 900ms spacing so HTTP/2 never throttles
for (const shot of SHOTS) {
  if (savedTasks[shot.id]) {
    console.log(`[Seedance Flash] Reusing task ${shot.id} -> ${savedTasks[shot.id]}`);
    continue;
  }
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
  if (!res.ok) {
    throw new Error(`Create failed for ${shot.id} (${res.status}): ${await res.text()}`);
  }
  const j = await res.json();
  savedTasks[shot.id] = j.id;
  await fs.writeFile(tasksCachePath, JSON.stringify(savedTasks, null, 2));
  console.log(`[Seedance Flash] Submitted ${shot.id} -> ${j.id}`);
  await new Promise((r) => setTimeout(r, 900));
}

// Step 2: Poll all 7 tasks until done
async function waitAndDownload(shot) {
  const taskId = savedTasks[shot.id];
  const outClean = path.join(vidDir, `${shot.id}.mp4`);
  const outRaw = path.join(vidDir, `${shot.id}-raw.mp4`);

  while (true) {
    const poll = await fetch(`${ARK_BASE_URL}/contents/generations/tasks/${taskId}`, {
      headers: { Authorization: `Bearer ${ARK_API_KEY}` },
    });
    if (!poll.ok) throw new Error(`Poll failed for ${shot.id}: ${await poll.text()}`);
    const sj = await poll.json();
    if (sj.status === 'succeeded') {
      const videoUrl = sj.content?.video_url;
      const vBuf = Buffer.from(await (await fetch(videoUrl)).arrayBuffer());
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

      const durStr = execFileSync(
        'ffprobe',
        ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', outClean],
        { encoding: 'utf8' }
      ).trim();
      console.log(`[Seedance Flash] DONE ${shot.id} (${durStr}s)`);
      return { id: shot.id, duration: Number(parseFloat(durStr).toFixed(3)), taskId };
    } else if (sj.status === 'failed' || sj.status === 'cancelled') {
      throw new Error(`Task ${shot.id} (${taskId}) ${sj.status}: ${JSON.stringify(sj.error || sj)}`);
    }
    await new Promise((r) => setTimeout(r, 4500));
  }
}

const summary = [];
for (const shot of SHOTS) {
  summary.push(await waitAndDownload(shot));
}
await fs.writeFile(path.join(vidDir, 'clips-manifest.json'), JSON.stringify(summary, null, 2));
console.log('ALL 7 SEEDANCE FLASH CLIPS COMPLETED!', summary);
