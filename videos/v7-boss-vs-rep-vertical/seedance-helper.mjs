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
// Explicitly use the smaller Flash model requested by user!
const SEEDANCE_MODEL = env.ARK_SEEDANCE_FLASH_MODEL || 'doubao-seedance-2-5-flash-261115';

const projectDir = path.resolve(process.cwd(), 'videos/v7-boss-vs-rep-vertical');
const imgDir = path.join(projectDir, 'assets/images');
const vidDir = path.join(projectDir, 'assets/videos');
await fs.mkdir(vidDir, { recursive: true });

export async function generateSeedanceClip({ id, firstFrameName, refImageNames = [], duration = 5, prompt }) {
  const outRaw = path.join(vidDir, `${id}-raw.mp4`);
  const outClean = path.join(vidDir, `${id}.mp4`);

  const content = [{ type: 'text', text: prompt }];

  if (firstFrameName) {
    const buf = await fs.readFile(path.join(imgDir, firstFrameName));
    content.push({
      type: 'image_url',
      image_url: { url: `data:image/png;base64,${buf.toString('base64')}` },
      role: 'first_frame',
    });
  } else if (refImageNames.length > 0) {
    for (const rn of refImageNames) {
      const buf = await fs.readFile(path.join(imgDir, rn));
      content.push({
        type: 'image_url',
        image_url: { url: `data:image/png;base64,${buf.toString('base64')}` },
        role: 'reference_image',
      });
    }
  }

  const payload = {
    model: SEEDANCE_MODEL,
    content,
    generate_audio: true,
    ratio: firstFrameName ? 'adaptive' : '9:16',
    duration,
    watermark: false,
  };

  console.log(`[Seedance Flash] Submitting ${id} (${duration}s) on ${SEEDANCE_MODEL}...`);
  const createRes = await fetch(`${ARK_BASE_URL}/contents/generations/tasks`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${ARK_API_KEY}`,
    },
    body: JSON.stringify(payload),
  });

  if (!createRes.ok) {
    throw new Error(`Seedance create failed for ${id} (${createRes.status}): ${await createRes.text()}`);
  }
  const createJson = await createRes.json();
  const taskId = createJson.id;
  console.log(`[Seedance Flash] ${id} task created: ${taskId}`);

  while (true) {
    await new Promise((r) => setTimeout(r, 4000));
    const pollRes = await fetch(`${ARK_BASE_URL}/contents/generations/tasks/${taskId}`, {
      headers: { Authorization: `Bearer ${ARK_API_KEY}` },
    });
    if (!pollRes.ok) {
      throw new Error(`Poll failed for ${id} (${pollRes.status}): ${await pollRes.text()}`);
    }
    const statusJson = await pollRes.json();
    const st = statusJson.status;
    if (st === 'succeeded') {
      const videoUrl = statusJson.content?.video_url;
      if (!videoUrl) throw new Error(`No video_url in succeeded task ${taskId}: ${JSON.stringify(statusJson)}`);
      const vRes = await fetch(videoUrl);
      const vBuf = Buffer.from(await vRes.arrayBuffer());
      await fs.writeFile(outRaw, vBuf);
      // Re-encode with -g 30 and 30fps for frame-accurate HyperFrames seeking while preserving native stereo audio!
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
      const probe = execFileSync(
        'ffprobe',
        [
          '-v',
          'error',
          '-show_entries',
          'stream=codec_type,codec_name,width,height,duration',
          '-of',
          'json',
          outClean,
        ],
        { encoding: 'utf8' }
      );
      console.log(`[Seedance Flash] Finished ${id} -> ${outClean}`, JSON.parse(probe).streams);
      return outClean;
    } else if (st === 'failed' || st === 'cancelled') {
      throw new Error(`Task ${taskId} (${id}) ${st}: ${JSON.stringify(statusJson.error || statusJson)}`);
    } else {
      console.log(`[Seedance Flash] ${id} (${taskId}) status=${st}...`);
    }
  }
}

// If invoked directly with --test-s01, run S01 test clip
if (process.argv.includes('--test-s01')) {
  await generateSeedanceClip({
    id: 's01-boss-slam',
    firstFrameName: 's01-first.png',
    duration: 6,
    prompt:
      '固定中近景微推镜头。会议室里，左侧戴黑半框眼镜穿深藏青西装的42岁中年男老板猛地一巴掌重重拍在胡桃木会议桌上，指着右前方的员工暴怒大声训斥，浑厚威严愤怒的中年男声清晰普通话对白：“我花十几万买这套系统是摆设吗？！谁再私下开单不走系统，提成全部清零！”口型与台词精准同步，真实拍桌巨响与会议室自然混响，严禁任何背景音乐，画面无任何字幕水印。',
  });
}
