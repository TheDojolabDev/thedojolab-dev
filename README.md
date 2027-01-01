# The Dojolab

Company one-pager built with SvelteKit and Tailwind CSS.

## Editing content

Lists, engagements, contact links and the founder photo path live in
[`src/lib/content.ts`](./src/lib/content.ts). Before going live, set the real `email` there, set
`contact.formEndpoint` to a form service, and complete the draft in
[`src/routes/privacy/+page.svelte`](./src/routes/privacy/+page.svelte). Longer prose lives in
[`src/routes/+page.svelte`](./src/routes/+page.svelte) and
[`src/lib/components/Hero.svelte`](./src/lib/components/Hero.svelte). The How we work page is in
[`src/routes/how-we-work/+page.svelte`](./src/routes/how-we-work/+page.svelte).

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
