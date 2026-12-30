import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';

const envText = await fs.readFile(path.resolve(process.cwd(), '.env'), 'utf8');
const env = {};
for (const line of envText.split('\n')) {
  const t = line.trim();
  if (!t || t.startsWith('#')) continue;
  const i = t.indexOf('=');
  if (i !== -1) env[t.slice(0, i).trim()] = t.slice(i + 1).trim().replace(/^['"]|['"]$/g, '');
}

const API_KEY = env.VOLC_SPEECH_API_KEY;
if (!API_KEY) throw new Error('Missing VOLC_SPEECH_API_KEY');

const voDir = path.resolve(process.cwd(), 'videos/v7-boss-vs-rep-vertical/assets/vo');
await fs.mkdir(voDir, { recursive: true });

// Locked voice IDs across the entire drama
const BOSS_VOICE = 'zh_male_m191_uranus_bigtts'; // 沉稳浑厚中年男声（支持强情感指令）
const REP_VOICE = 'zh_male_taocheng_uranus_bigtts'; // 干练清亮青年男声

const LINES = [
  {
    id: 'vo-01-boss-fury',
    role: 'boss',
    speaker: BOSS_VOICE,
    emotion: '用极度严厉暴怒、在会议室拍桌子训斥下属的老板语气大声说，语速偏快有压迫感',
    speech_rate: 8,
    text: '我花十几万买这套系统是摆设吗？！谁再私下开单不走系统，提成全部清零！',
  },
  {
    id: 'vo-02-rep-retort',
    role: 'rep',
    speaker: REP_VOICE,
    emotion: '用压着火气、不卑不亢正面顶回去的干练年轻男声说',
    speech_rate: 10,
    text: '王总，不是我们不用，是这破系统真开不出单，客户根本等不起！',
  },
  {
    id: 'vo-03-boss-sneer',
    role: 'boss',
    speaker: BOSS_VOICE,
    emotion: '用冷笑不屑、傲慢严厉的老板语气快速说',
    speech_rate: 10,
    text: '少找借口！就是你们懒！',
  },
  {
    id: 'vo-04-rep-challenge',
    role: 'rep',
    speaker: REP_VOICE,
    emotion: '用冷静硬刚、字字有力将对方一军的干脆语气说',
    speech_rate: 12,
    text: '行，正好美国客户急着要PI打定金，半小时上飞机。这单提成我不要了，半小时内您亲自开出来，我天天睡公司！',
  },
  {
    id: 'vo-05-boss-cocky',
    role: 'boss',
    speaker: BOSS_VOICE,
    emotion: '用嗤之以鼻、自信满满觉得小菜一碟的傲慢语气说',
    speech_rate: 10,
    text: '开张单子能有多难？看好了！',
  },
  {
    id: 'vo-06-boss-fax',
    role: 'boss',
    speaker: BOSS_VOICE,
    emotion: '用越来越急躁抓狂、匪夷所思吐槽的语气说',
    speech_rate: 12,
    text: '不是，开个单还得先建商机？这都哪年了老外哪来的传真号啊？！不填还不让保存？！',
  },
  {
    id: 'vo-07-boss-timeout',
    role: 'boss',
    speaker: BOSS_VOICE,
    emotion: '用彻底傻眼崩溃、声音颤抖破防抓狂的语气大声说',
    speech_rate: 8,
    text: '我刚填了二十分钟的产品明细呢？！超时退出连个草稿都不存啊？！',
  },
  {
    id: 'vo-08-boss-lock',
    role: 'boss',
    speaker: BOSS_VOICE,
    emotion: '用气急败坏、青筋暴起对着电脑咆哮的语气快速说',
    speech_rate: 12,
    text: '我是老板！我自己批我自己的单子还要走三级审批？！审批入口藏哪儿去了？！',
  },
  {
    id: 'vo-09-boss-refund',
    role: 'boss',
    speaker: BOSS_VOICE,
    emotion: '用火山爆发般暴怒咆哮、打电话骂人的语气大声吼出来',
    speech_rate: 10,
    text: '喂行政吗？！去查查谁买的这破软件，立刻给我退了！！这不是管员工的，这是来断我财路的！！',
  },
  {
    id: 'vo-10-boss-ending',
    role: 'boss',
    speaker: BOSS_VOICE,
    emotion: '用稍微有点尴尬心虚、放下架子故作镇定的温和老板语气说',
    speech_rate: 6,
    text: '咳，之前那破玩意儿退了。刚我自己试了一遍 SailCRM，不用填传真号也不会清空，你们踏实开单去吧。',
  },
];

async function synthesizeLine(item) {
  const resourceIds = ['seed-tts-2.0', 'volc.service_type.10029'];
  let lastErr = '';
  for (const resourceId of resourceIds) {
    const res = await fetch('https://openspeech.bytedance.com/api/v3/tts/unidirectional', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Api-Key': API_KEY,
        'X-Api-Resource-Id': resourceId,
        'X-Api-Request-Id': crypto.randomUUID(),
      },
      body: JSON.stringify({
        user: { uid: 'sailcrm-v7-drama' },
        req_params: {
          text: item.text,
          speaker: item.speaker,
          additions: JSON.stringify({
            context_texts: [item.emotion],
            disable_markdown_filter: true,
          }),
          audio_params: {
            format: 'mp3',
            sample_rate: 24000,
            speech_rate: item.speech_rate || 0,
          },
        },
      }),
    });

    const rawText = await res.text();
    if (!res.ok) {
      lastErr = `${resourceId} HTTP ${res.status}: ${rawText.slice(0, 240)}`;
      continue;
    }

    const chunks = [];
    for (const line of rawText.split('\n')) {
      const s = line.trim();
      if (!s) continue;
      const clean = s.startsWith('data:') ? s.slice(5).trim() : s;
      if (!clean || clean === '[DONE]') continue;
      try {
        const obj = JSON.parse(clean);
        if (obj.code && obj.code !== 0 && obj.code !== 20000000) {
          lastErr = `${resourceId} code=${obj.code}: ${obj.message || clean}`;
        }
        if (obj.data) {
          chunks.push(Buffer.from(obj.data, 'base64'));
        }
      } catch {
        // ignore non-json lines
      }
    }

    if (chunks.length > 0) {
      const audioBuf = Buffer.concat(chunks);
      const outPath = path.join(voDir, `${item.id}.mp3`);
      await fs.writeFile(outPath, audioBuf);
      const durStr = execFileSync(
        'ffprobe',
        ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', outPath],
        { encoding: 'utf8' }
      ).trim();
      const duration = Number(parseFloat(durStr).toFixed(3));
      console.log(`[TTS] ${item.id} (${item.role}) -> ${duration}s (${(audioBuf.length / 1024).toFixed(1)} KB)`);
      return { ...item, file: `assets/vo/${item.id}.mp3`, duration };
    }
  }
  throw new Error(`Failed TTS for ${item.id}: ${lastErr}`);
}

const results = [];
for (const line of LINES) {
  results.push(await synthesizeLine(line));
}

await fs.writeFile(path.join(voDir, 'vo-manifest.json'), JSON.stringify(results, null, 2));
console.log(`Total VO speech duration: ${results.reduce((a, b) => a + b.duration, 0).toFixed(2)}s`);
