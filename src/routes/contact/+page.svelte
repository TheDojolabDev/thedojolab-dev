<script lang="ts">
	/* eslint-disable svelte/no-navigation-without-resolve -- only mailto links */
	import ContactForm from '#lib/components/ContactForm.svelte';
	import Seo from '#lib/components/Seo.svelte';
	import { contact } from '#lib/content.ts';
</script>

<Seo
	title="Contact | The Dojolab"
	description="Book a 30-min call, submit your RFP or drop The Dojolab a line about your frontend modernization."
/>

<main id="main" tabindex="-1" class="bg-white">
	<div class="wrap grid gap-16 py-20 md:py-28 lg:grid-cols-2">
		<div>
			<h1 class="text-[2.5rem] leading-[1.15]">Drop us a line</h1>
			<p class="mt-8 max-w-xl text-lg">
				Tell us what you're working on. Rather talk? Book a call and ask us for references.
			</p>
			<div class="mt-12 flex flex-col gap-4 sm:flex-row">
				<a href={contact.booking} class="pill pill-solid">Book a 30-min call</a>
				<a href={contact.rfp} class="pill hover:bg-ink hover:text-acid">Submit your RFP</a>
			</div>
		</div>
		<ContactForm />
	</div>
</main>
