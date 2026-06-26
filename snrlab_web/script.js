import { chromium } from 'playwright';
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('https://valientebrands.com', { waitUntil: 'networkidle' });
  const text = await page.evaluate(() => document.body.innerText);
  console.log("TEXT CONTENT:");
  console.log(text);
  await browser.close();
})();
