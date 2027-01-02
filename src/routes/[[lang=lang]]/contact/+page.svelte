<script lang="ts">
	import { page } from '$app/state';
	import { messages, toLocale } from '#lib/i18n/index.ts';
	/* eslint-disable svelte/no-navigation-without-resolve -- only mailto links */
	import ContactForm from '#lib/components/ContactForm.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { contact } from '#lib/content.ts';

	const locale = $derived(toLocale(page.params.lang));
	const t = $derived(messages[locale]);
</script>

<Seo {...t.seo.contact} />

<main id="main" tabindex="-1" class="bg-white">
	<div class="wrap grid gap-16 py-20 md:py-28 lg:grid-cols-2">
		<div>
			<h1 class="text-[2.5rem] leading-[1.15]">{t.contactPage.title}</h1>
			<p class="mt-8 max-w-xl text-lg">
				{t.contactPage.text}
			</p>
			<p class="mt-4 max-w-xl text-lg">
				{t.contactPage.email}
				<a href="mailto:{contact.email}" class="underline underline-offset-4">{contact.email}</a>
			</p>
			<div class="mt-12 flex flex-col gap-4 sm:flex-row">
				<a href={contact.booking} target="_blank" rel="noopener" class="pill pill-solid">
					{t.book}
				</a>
			</div>
		</div>
		<ContactForm />
	</div>
</main>
