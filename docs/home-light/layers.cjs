const { chromium } = require(process.env.PW),
  films = require('./films.json'),
  fs = require('fs');
(async () => {
  const b = await chromium.launch({ headless: true });
  try {
    const ctx = await b.newContext({
      viewport: { width: 1920, height: 88 },
      reducedMotion: 'reduce',
    });
    const p = await ctx.newPage();
    const logoSvg = fs.readFileSync('../../public/images/brand/sailai-suffix-horizontal.svg', 'utf8');
    const logoDataUrl = 'data:image/svg+xml;base64,' + Buffer.from(logoSvg, 'utf8').toString('base64');
    for (let [i, [slug, name, q, cover, steps]] of films.entries()) {
      for (let [j, [t, title]] of steps.entries()) {
        await p.setContent(
          `<style>*{box-sizing:border-box}body{margin:0;padding:0 76px;background:#f6f9fd;display:flex;align-items:center;gap:15px;height:88px;color:#122444;font:600 29px "PingFang SC",sans-serif}.brand-logo{height:44px;width:auto;display:block}strong{padding-left:26px;margin:0 auto 0 12px;border-left:2px solid #ccd9eb}span{color:#73839b;padding:6px 16px;border-radius:10px;font-size:25px}.on{background:#dfedff;color:#1553cb}</style><img class="brand-logo" src="${logoDataUrl}" alt="SailAI"><strong>${name}</strong>${steps.map((s, k) => '<span class="' + (j === k ? 'on' : '') + '">' + s[1] + '</span>').join('')}`,
        );
        await p.screenshot({ path: 'layers/' + i + '-' + j + '.png' });
      }
    }
    await p.setViewportSize({ width: 1920, height: 1080 });
    const outroRaw = fs
      .readFileSync('../light-films/outro.html', 'utf8')
      .replace('../../public/images/brand/sailai-suffix-horizontal.svg', logoDataUrl);
    await p.setContent(outroRaw);
    await p.screenshot({ path: '../light-films/outro.png', omitBackground: true });

    const brandOutro = outroRaw
      .replace('守住底价与客资，', '把繁琐交给系统，')
      .replace('算清每一分真净利。', '让外贸全力远航。')
      .replace('双向防飞单　 ·　水单真利润　 ·　独享私有库', '客户跟进　 ·　报价接单　 ·　经营分析')
      .replace('预约老板视角实机演示', '预约专属演示');
    await p.setContent(brandOutro);
    await p.screenshot({ path: 'layers/brand.png', omitBackground: true });
  } finally {
    await b.close();
  }
})();
