# Md. Zaed Hassan — Portfolio

Personal portfolio for Md. Zaed Hassan, software engineer and computer science graduate. It presents engineering interests, public GitHub projects, a résumé, video editing, and graphic design work.

## Technology

- Next.js 15 (App Router), React 19, TypeScript and JavaScript
- Tailwind CSS 4
- GitHub's public REST API for the public repository gallery

## Local development

Requires a Node.js version supported by Next.js 15 (Node.js 18.18 or later).

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

## Verification

```bash
npm run typecheck
npm run lint
npm run build
```

These commands must be run in a development or CI environment; passing results have not been verified for this update.

## Pages

- `/` — Professional introduction, interests and contact
- `/software` — Live public GitHub repository listing
- `/resume` — Résumé preview and downloadable PDF
- `/graphics` — Existing graphic design gallery
- `/video` — Video editing section

The software gallery displays only public, non-fork, non-archived projects. It uses existing GitHub descriptions and does not invent screenshots or achievements. The gallery depends on the public GitHub API and may be subject to rate limits.

## Updating content

- Landing page: `src/app/page.tsx`
- Navigation: `src/components/ResponsiveNav.jsx`
- Global styling: `src/app/globals.css`
- Resume asset: `public/resume/Md_Zaed_Hassan_resume.pdf`
- Project gallery: `src/components/GitHubProjectsSection.jsx`
- Search/social metadata: `src/app/layout.tsx`

Publish only factual academic or professional accomplishments. Confirm the résumé is current before sharing it publicly.

## Deployment

Deploy to a Next.js-compatible runtime with `npm ci && npm run build` and `npm run start`, or through the existing host's standard Next.js deployment process. Preserve the previous release for rollback. A live domain is not configured in this repository's documented setup, so no canonical URL or sitemap host is assumed.
