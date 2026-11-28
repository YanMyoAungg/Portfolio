# Yan Myo Aung — Portfolio

A multi-page portfolio built with Next.js App Router, TypeScript, Tailwind CSS 3, and MDX.

## Pages

- `/` — home, selected work, experience, stack, contact
- `/projects` — project archive
- `/projects/[slug]` — individual project pages
- `/blog` — writing index
- `/blog/[slug]` — MDX posts
- `/about` — profile and approach
- `/resume` — HTML resume with a generated PDF

## Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Content

- Projects: `src/content/projects/*.mdx`
- Blog posts: `src/content/blog/*.mdx`
- Experience: `src/data/experience.ts`
- Resume: `src/data/resume.ts`

Frontmatter is validated at build time. Draft blog posts are excluded from production lists, sitemap, and RSS.

## Checks

```bash
npm run build
npm run lint
npm run typecheck
npm test
npm run test:e2e
```

Regenerate the resume PDF after changing `src/data/resume.ts`:

```bash
npm run generate:resume
```

The script expects the dev server at `http://127.0.0.1:3000`.

## Deployment

Deploy on Vercel. Set `NEXT_PUBLIC_SITE_URL` to the production URL when using a custom domain.
