This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## End-to-end tests (Playwright)

Browser tests live in `tests/e2e/` (config: `playwright.config.ts`). They run against a **production build**,
because carousel timings and image loading differ in `next dev`.

```bash
npm install
npx playwright install chromium   # once per machine (skip if you set E2E_CHANNEL below)
npm run build
npm run test:e2e                  # starts `next start` on port 3100 if nothing is running there
```

Options (environment variables):

- `E2E_CHANNEL=chrome` (or `msedge`): use an installed browser instead of Playwright's Chromium.
- `E2E_PORT=4000`: run the local production server on another port.
- `E2E_BASE_URL=https://…`: test an already-running site (e.g. a Vercel preview); no local server is started.

Useful extras: `npx playwright test --ui` (interactive), `npx playwright show-report` (last HTML report).
The hero suite (`hero-carousel.spec.ts`, about 3 minutes) measures real 4 s / 12 s timings, so tests run one at a time.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
