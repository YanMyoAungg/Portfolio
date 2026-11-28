import { chromium } from '@playwright/test';

async function main() {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  await page.goto('http://127.0.0.1:3000/resume', {
    waitUntil: 'networkidle',
  });
  await page.emulateMedia({ media: 'print' });

  await page.pdf({
    path: 'public/resume.pdf',
    format: 'A4',
    printBackground: true,
    margin: {
      top: '16mm',
      bottom: '16mm',
      left: '14mm',
      right: '14mm',
    },
  });

  await browser.close();
  console.log('Wrote public/resume.pdf');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
