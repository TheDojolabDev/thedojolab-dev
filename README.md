# The Dojolab

Company one-pager built with SvelteKit and Tailwind CSS.

## Editing content

Lists, engagements, company details, contact links and the founder photo path live in
[`src/lib/content.ts`](./src/lib/content.ts). Before going live, set a real booking link there and have
[`src/routes/privacy/+page.svelte`](./src/routes/privacy/+page.svelte) checked, adding any new
provider to it. Longer prose lives in
[`src/routes/+page.svelte`](./src/routes/+page.svelte) and
[`src/lib/components/Hero.svelte`](./src/lib/components/Hero.svelte). The How we work, Cases and contact pages
are in [`src/routes/how-we-work/+page.svelte`](./src/routes/how-we-work/+page.svelte),
[`src/routes/cases/+page.svelte`](./src/routes/cases/+page.svelte) and
[`src/routes/contact/+page.svelte`](./src/routes/contact/+page.svelte). The workflow steps, cases and
FAQ answers are in `content.ts`. `siteUrl` there is the live address used for link previews (image: `static/og.png`).

## Contact form

The form posts to [`src/routes/api/contact/+server.ts`](./src/routes/api/contact/+server.ts), which
sends the message through [Resend](https://resend.com) to the address in `content.ts`. It needs:

- `dojolab.dev` verified as a sending domain in Resend.
- `RESEND_API_KEY` in `.env` locally (copy `.env.example`) and in the Vercel project's environment
  variables. Redeploy after adding it.

## Languages

English is the main language, at `/`. Dutch is under `/nl` and French under `/fr`. All texts are in
[`src/lib/i18n`](./src/lib/i18n): change a text in all three files. `en.ts` decides which texts
exist, and the type check and unit tests fail when a translation misses one.

## Developing

```sh
pnpm install
pnpm dev
```

## Building

```sh
pnpm build
pnpm preview
```

The site is set up to deploy on Vercel with
[`@sveltejs/adapter-vercel`](https://svelte.dev/docs/kit/adapter-vercel).
