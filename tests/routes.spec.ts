import { expect, test } from '@playwright/test';

const projects = [
  { slug: 'journey-lms', title: 'Journey Edu' },
  { slug: 'shay-saung', title: 'Shay Saung' },
  { slug: 'rag-sourcebook', title: 'RAG Sourcebook' },
  { slug: 'bookmark-graveyard', title: 'Bookmark Graveyard Bot' },
];

test('home page renders and links to work and resume', async ({ page }) => {
  await page.goto('/');

  await expect(page.locator('h1')).toContainText('YAN MYO');
  await expect(
    page.getByRole('link', { name: /VIEW MY WORK/i })
  ).toHaveAttribute('href', '/projects');
  await expect(
    page.getByRole('link', { name: /DOWNLOAD RESUME/i }).first()
  ).toHaveAttribute('href', '/resume.pdf');
  await expect(page.locator('a[href="/projects/journey-lms"]').first()).toBeVisible();
});

test('projects index lists every project', async ({ page }) => {
  await page.goto('/projects');

  await expect(page).toHaveTitle('Projects | Yan Myo Aung');

  const hrefs = await page
    .locator('a[href^="/projects/"]')
    .evaluateAll((links) => [
      ...new Set(links.map((link) => link.getAttribute('href'))),
    ]);

  expect(hrefs.sort()).toEqual(
    projects.map((project) => `/projects/${project.slug}`).sort()
  );

  await expect(
    page.getByText(/This archive includes only the work I can share publicly/)
  ).toBeVisible();
});

test('public project shows live and GitHub links', async ({ page }) => {
  await page.goto('/projects/rag-sourcebook');

  const article = page.locator('article');

  await expect(
    article.getByRole('link', { name: /Live site/i })
  ).toHaveAttribute('href', 'https://rag-sourcebook-client.vercel.app/');
  await expect(
    article.getByRole('link', { name: /GitHub/i })
  ).toHaveAttribute(
    'href',
    'https://github.com/YanMyoAungg/rag-sourcebook-client'
  );
});

test('project without a public repo shows only the live link', async ({
  page,
}) => {
  await page.goto('/projects/shay-saung');

  const article = page.locator('article');

  await expect(
    article.getByRole('link', { name: /Live site/i })
  ).toHaveAttribute('href', 'https://www.shay-saung.com/');
  await expect(article.getByRole('link', { name: /GitHub/i })).toHaveCount(0);
});

for (const project of projects) {
  test(`project detail renders: ${project.slug}`, async ({ page }) => {
    const response = await page.goto(`/projects/${project.slug}`);

    expect(response?.status()).toBe(200);
    await expect(page.locator('h1')).toContainText(project.title);
    await expect(page.locator('.prose-retro')).toBeVisible();
  });
}

test('unknown project returns 404', async ({ page }) => {
  const response = await page.goto('/projects/does-not-exist');
  expect(response?.status()).toBe(404);
});

test('blog lists published posts and excludes drafts', async ({ page }) => {
  await page.goto('/blog');

  await expect(page).toHaveTitle('Blog | Yan Myo Aung');
  await expect(page.locator('a[href="/blog/rag-sourcebook"]').first()).toBeVisible();
  await expect(
    page.locator('a[href="/blog/multi-tenant-isolation"]').first()
  ).toBeVisible();
  await expect(
    page.locator('a[href="/blog/bookmark-graveyard"]').first()
  ).toBeVisible();
  await expect(page.getByText('Draft Notes on Type-Safe APIs')).toHaveCount(0);
});

test('blog post renders with prose and table of contents', async ({ page }) => {
  const response = await page.goto('/blog/rag-sourcebook');

  expect(response?.status()).toBe(200);
  await expect(page.locator('h1')).toContainText('Building RAG Sourcebook');
  await expect(page.locator('.prose-retro')).toBeVisible();
  await expect(
    page.getByRole('navigation', { name: 'Table of contents' })
  ).toBeVisible();
});

test('unknown blog post returns 404', async ({ page }) => {
  const response = await page.goto('/blog/does-not-exist');
  expect(response?.status()).toBe(404);
});

test('about and resume pages render', async ({ page, request }) => {
  await page.goto('/about');
  await expect(page.locator('h1')).toHaveText('Yan Myo Aung');
  await expect(page.getByRole('heading', { name: 'Who I am' })).toBeVisible();

  await page.goto('/resume');
  await expect(page).toHaveTitle('Resume | Yan Myo Aung');
  await expect(
    page.getByRole('link', { name: /Download Resume/i })
  ).toHaveAttribute('href', '/resume.pdf');

  const pdf = await request.get('/resume.pdf');
  expect(pdf.status()).toBe(200);
  expect(pdf.headers()['content-type']).toContain('pdf');
});

test('sitemap, robots, and RSS include only published content', async ({
  request,
}) => {
  const sitemap = await request.get('/sitemap.xml');
  expect(sitemap.status()).toBe(200);
  const sitemapText = await sitemap.text();
  expect(sitemapText).toContain('/projects/journey-lms');
  expect(sitemapText).toContain('/blog/rag-sourcebook');
  expect(sitemapText).not.toContain('/blog/draft-example');

  const robots = await request.get('/robots.txt');
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toContain('Sitemap:');

  const rss = await request.get('/rss.xml');
  expect(rss.status()).toBe(200);
  const rssText = await rss.text();
  expect(rssText).toContain('Building RAG Sourcebook');
  expect(rssText).not.toContain('Draft Notes on Type-Safe APIs');
});

test('pages have unique titles', async ({ page }) => {
  const routes = [
    '/',
    '/projects',
    '/projects/journey-lms',
    '/blog',
    '/blog/rag-sourcebook',
    '/about',
    '/resume',
  ];
  const titles: string[] = [];

  for (const route of routes) {
    await page.goto(route);
    titles.push(await page.title());
  }

  expect(new Set(titles).size).toBe(titles.length);
});

test('mobile layout has no horizontal overflow', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });

  for (const route of ['/', '/projects', '/blog', '/about', '/resume']) {
    await page.goto(route);
    const overflows = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth + 1
    );
    expect(overflows, `horizontal overflow on ${route}`).toBe(false);
  }
});

test('anchored headings clear the sticky header', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/blog/rag-sourcebook');

  await page.evaluate(() => {
    location.hash = '#the-problem';
  });

  const { headingTop, headerBottom } = await page.evaluate(() => {
    const headingEl = document.querySelector('#the-problem');
    const headerEl = document.querySelector('header');
    return {
      headingTop: headingEl ? headingEl.getBoundingClientRect().top : Number.NaN,
      headerBottom: headerEl ? headerEl.getBoundingClientRect().bottom : Number.NaN,
    };
  });

  expect(headingTop).toBeGreaterThanOrEqual(headerBottom);
});
