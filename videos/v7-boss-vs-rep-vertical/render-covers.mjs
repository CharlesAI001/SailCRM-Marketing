import fs from 'node:fs/promises';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import os from 'node:os';

const projectDir = path.resolve(process.cwd(), 'videos/v7-boss-vs-rep-vertical');
const imgDir = path.join(projectDir, 'assets/images');
const fontPath = path.join(projectDir, 'assets/fonts/DouyinSansBold.otf');
const rendersDir = path.join(projectDir, 'renders');

const chromeRoot = path.join(os.homedir(), '.cache/hyperframes/chrome/chrome-headless-shell');
const versions = await fs.readdir(chromeRoot);
const chromeBin = path.join(
  chromeRoot,
  versions[0],
  'chrome-headless-shell-mac-arm64/chrome-headless-shell'
);

const fontB64 = (await fs.readFile(fontPath)).toString('base64');

async function buildSimpleCover({ plateFile, outPng, outJpg, line1, line2, size1 = 96, size2 = 104 }) {
  const plateB64 = (await fs.readFile(path.join(imgDir, plateFile))).toString('base64');
  const html = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="UTF-8" />
<style>
  @font-face {
    font-family: "DouyinCover";
    src: url("data:font/otf;base64,${fontB64}") format("opentype");
    font-weight: 700 900;
  }
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body {
    width: 1080px;
    height: 1920px;
    overflow: hidden;
    background: #000;
    font-family: "DouyinCover", "PingFang SC", sans-serif;
  }
  .stage {
    position: relative;
    width: 1080px;
    height: 1920px;
    overflow: hidden;
  }
  .bg {
    position: absolute;
    inset: 0;
    width: 1080px;
    height: 1920px;
    object-fit: cover;
    object-position: center top;
  }
  .scrim {
    position: absolute;
    left: 0;
    bottom: 0;
    width: 1080px;
    height: 820px;
    background: linear-gradient(
      to top,
      rgba(5, 7, 12, 0.88) 0%,
      rgba(5, 7, 12, 0.62) 48%,
      rgba(5, 7, 12, 0.16) 78%,
      rgba(5, 7, 12, 0) 100%
    );
  }
  /* Pure 2-line giant colloquial Douyin headline (0.3s instant comprehension!) */
  .title-stack {
    position: absolute;
    left: 0;
    top: 1210px;
    width: 1080px;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 0 24px;
    gap: 14px;
  }
  .line-white {
    font-size: ${size1}px;
    font-weight: 900;
    color: #ffffff;
    line-height: 1.15;
    letter-spacing: -0.01em;
    -webkit-text-stroke: 20px #000000;
    paint-order: stroke fill;
    filter: drop-shadow(0 12px 0px #000000);
  }
  .line-yellow {
    font-size: ${size2}px;
    font-weight: 900;
    color: #ffe600;
    line-height: 1.15;
    letter-spacing: -0.01em;
    -webkit-text-stroke: 22px #000000;
    paint-order: stroke fill;
    filter: drop-shadow(0 14px 0px #000000);
  }
</style>
</head>
<body>
  <div class="stage">
    <img class="bg" src="data:image/png;base64,${plateB64}" />
    <div class="scrim"></div>
    <div class="title-stack">
      <div class="line-white">${line1}</div>
      <div class="line-yellow">${line2}</div>
    </div>
  </div>
</body>
</html>`;

  const tmpHtml = path.join(os.tmpdir(), `v7-simple-cover-${Date.now()}-${Math.random().toString(36).slice(2)}.html`);
  await fs.writeFile(tmpHtml, html);

  execFileSync(
    chromeBin,
    [
      '--headless',
      '--hide-scrollbars',
      '--force-device-scale-factor=1',
      '--window-size=1080,1920',
      `--screenshot=${outPng}`,
      `file://${tmpHtml}`,
    ],
    { stdio: 'ignore' }
  );
  await fs.unlink(tmpHtml).catch(() => {});

  execFileSync('ffmpeg', ['-y', '-i', outPng, '-q:v', '2', outJpg], { stdio: 'ignore' });
  await fs.unlink(outPng).catch(() => {});
  console.log(`[Cover] Rendered ${outJpg}`);
}

await buildSimpleCover({
  plateFile: 'cover-plate-a-meltdown.png',
  outPng: path.join(rendersDir, 'sailcrm-v7-cover-1.png'),
  outJpg: path.join(rendersDir, 'sailcrm-v7-cover-1.jpg'),
  line1: '老板逼我用破软件',
  line2: '让他自己用，急疯了',
  size1: 98,
  size2: 100,
});

await buildSimpleCover({
  plateFile: 'cover-plate-a-meltdown.png',
  outPng: path.join(rendersDir, 'sailcrm-v7-cover-2.png'),
  outJpg: path.join(rendersDir, 'sailcrm-v7-cover-2.jpg'),
  line1: '老板非说这软件好用',
  line2: '自己用10分钟崩溃了',
  size1: 92,
  size2: 94,
});

await buildSimpleCover({
  plateFile: 'cover-plate-b-cocky.png',
  outPng: path.join(rendersDir, 'sailcrm-v7-cover-3.png'),
  outJpg: path.join(rendersDir, 'sailcrm-v7-cover-3.jpg'),
  line1: '花十万买的破软件',
  line2: '老板自己用崩了',
  size1: 98,
  size2: 108,
});

// Sync Cover 1 as default Frame-0 poster
await fs.copyFile(path.join(rendersDir, 'sailcrm-v7-cover-1.jpg'), path.join(imgDir, 'cover-v7.jpg'));
await fs.copyFile(path.join(rendersDir, 'sailcrm-v7-cover-1.jpg'), path.join(rendersDir, 'sailcrm-v7-cover-a.jpg'));
await fs.copyFile(path.join(rendersDir, 'sailcrm-v7-cover-3.jpg'), path.join(rendersDir, 'sailcrm-v7-cover-b.jpg'));
console.log('All 3 colloquial covers rendered!');
