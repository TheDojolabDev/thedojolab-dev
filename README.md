# The Dojolab

Company one-pager built with SvelteKit and Tailwind CSS.

## Editing content

Lists, engagements, company details, contact links and the founder photo path live in
[`src/lib/content.ts`](./src/lib/content.ts). Before going live, set a real booking link there, set
`contact.formEndpoint` to a form service, and have
[`src/routes/privacy/+page.svelte`](./src/routes/privacy/+page.svelte) checked, adding any new
provider to it. Longer prose lives in
[`src/routes/+page.svelte`](./src/routes/+page.svelte) and
[`src/lib/components/Hero.svelte`](./src/lib/components/Hero.svelte). The How we work and contact
pages are in [`src/routes/how-we-work/+page.svelte`](./src/routes/how-we-work/+page.svelte) and
[`src/routes/contact/+page.svelte`](./src/routes/contact/+page.svelte). The workflow steps, cases and FAQ
answers are in `content.ts`. `siteUrl` there is the live address used for link previews (image: `static/og.png`).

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

> To deploy your app, you may need to install an [adapter](https://svelte.dev/docs/kit/adapters) for your target environment.
