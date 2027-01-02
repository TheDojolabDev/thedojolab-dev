# The Dojolab

The website of The Dojolab, live at [dojolab.dev](https://dojolab.dev). Built with SvelteKit and
Tailwind CSS, and hosted on Vercel.

## Developing

The Node version is in [`.nvmrc`](./.nvmrc).

```sh
fnm use # or: nvm use
pnpm install
cp -n .env.example .env # first time only; needed to send from the contact form
pnpm dev
```

| Command        | What it does                 |
| -------------- | ---------------------------- |
| `pnpm lint`    | Formatting and lint checks   |
| `pnpm format`  | Formats all files            |
| `pnpm check`   | Type check                   |
| `pnpm test`    | Unit tests and browser tests |
| `pnpm build`   | Production build             |
| `pnpm preview` | Serves the production build  |

The browser tests fake the contact endpoint where they send the form, so they send no email.

## Editing content

**Texts** are in [`src/lib/i18n`](./src/lib/i18n), including the cases, FAQ and privacy notice.

**Lists and settings** are in [`src/lib/content.ts`](./src/lib/content.ts): company details, email
address, booking link, site address, navigation, engagements, sectors, technical topics, tools,
workflow steps, order of the cases and founder photo.

**Layout** is in the pages and components:

- Pages: [`src/routes/[[lang=lang]]`](./src/routes/[[lang=lang]])
- Components: [`src/lib/components`](./src/lib/components)
- Colours and shared styles: [`src/routes/layout.css`](./src/routes/layout.css)
- Error page: [`src/routes/+error.svelte`](./src/routes/+error.svelte)

When you add a page, also add it to
[`src/routes/sitemap.xml/+server.ts`](./src/routes/sitemap.xml/+server.ts). When you add a service
that handles visitors' data, name it in the privacy notice.

## Languages

English is the main language, at `/`. Dutch is under `/nl` and French under `/fr`. Change a text in
all three files in `src/lib/i18n`. `en.ts` decides which texts exist, and the type check and unit
tests fail when a translation misses one.

## Contact form

The form posts to [`src/routes/api/contact/+server.ts`](./src/routes/api/contact/+server.ts), which
sends the message through [Resend](https://resend.com) to the email address in `content.ts`, with an
optional PDF or Word attachment. It needs:

- `dojolab.dev` verified as a sending domain in Resend.
- `RESEND_API_KEY` in `.env` locally and in the Vercel project's environment variables. Redeploy
  after changing it.

Sending from your own machine sends real email.

## Deploying

A push to `main` deploys to Vercel. Vercel takes its Node version from the project settings, not from
`.nvmrc`.

`siteUrl` in `content.ts` is used for canonical tags, link previews (image: `static/og.png`) and the
sitemap. It has to match the primary domain in Vercel. The address in
[`static/robots.txt`](./static/robots.txt) has to match too.
