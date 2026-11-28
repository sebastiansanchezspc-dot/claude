const { chromium } = require('playwright');
exports.open = async (opts = {}) => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: opts.dpr || 3, hasTouch: true, isMobile: true, serviceWorkers: 'block' });
  const p = await ctx.newPage(); p.on('pageerror', e => console.log('PAGEERR', e.message));
  await p.goto('http://localhost:4192/'); await p.waitForTimeout(1200);
  p.ev = s => p.evaluate(x => window.__eval(x), s);
  return { b, p };
};
