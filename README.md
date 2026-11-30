# SikarEducationInfo.com

Education guides for parents in Sikar district. Built with Next.js 16 (App Router), React 19 and TypeScript.

## Run and build

```bash
npm install
npm run dev     # http://localhost:3000
npm run lint
npm run build
npm start       # serve the production build
```

## Content

- Articles live in `lib/articles.ts` (typed sections, rendered by `components/ArticleBody.tsx`).
- Site URL, name and the shared metadata helper live in `lib/site.ts`.
- Styles are in `app/globals.css` (ported from the original static site).

## Environment variables

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL. Defaults to `https://sikareducationinfo.com`. Set it on preview deployments if you want canonicals to point at the preview. |
| `GOOGLE_SITE_VERIFICATION` | Google Search Console HTML-tag verification token. Rendered only when set. |

## Deploy

Vercel is recommended: import the project, set the env vars above, deploy.

The legacy URLs (`/index.html`, `/blog1.html`, `/blog2.html`, `/blog3.html` and their extensionless forms) are permanent redirects in `next.config.ts`. They need a Node.js or Vercel host; a static export (`output: "export"`) does not run redirects.

## After launch (SEO)

1. Add a Domain property for `sikareducationinfo.com` in Google Search Console (DNS verification), or a URL-prefix property verified with `GOOGLE_SITE_VERIFICATION`.
2. Submit `https://sikareducationinfo.com/sitemap.xml` under Sitemaps.
3. Use URL Inspection to request indexing for `/`, `/blog` and each article.
4. Check that the old `blog1.html`-style URLs return 308 redirects to the new article URLs.

## Open items

- The footer phone number (`+91 6363 356 8500`) has 11 digits after +91. Confirm the correct number (see the TODO in `components/Footer.tsx`).
