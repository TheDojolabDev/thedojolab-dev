<script lang="ts">
	import { page } from '$app/state';
	import { localize, messages, toLocale } from '#lib/i18n/index.ts';
	/* eslint-disable svelte/no-navigation-without-resolve -- plain root path; no base path configured */
	import { contact } from '#lib/content.ts';
	import { enquiryMailto, type Enquiry } from '#lib/mailto.ts';

	const locale = $derived(toLocale(page.params.lang));
	const t = $derived(messages[locale]);

	const fields = $derived([
		{ name: 'name', label: t.form.name, type: 'text', autocomplete: 'name', required: true },
		{ name: 'email', label: t.form.email, type: 'email', autocomplete: 'email', required: true },
		{
			name: 'company',
			label: t.form.company,
			type: 'text',
			autocomplete: 'organization',
			required: false
		}
	] as const);

	const inputClass = 'border-ink mt-2 block w-full border bg-white px-4 py-3';

	// Kept as a key, so the text follows the language
	let status = $state<'' | 'opened' | 'sent' | 'failed'>('');
	let sending = $state(false);

	async function send(event: SubmitEvent) {
		event.preventDefault();
		const form = event.currentTarget as HTMLFormElement;
		const data = new FormData(form);

		if (!contact.formEndpoint) {
			const enquiry = Object.fromEntries(data) as unknown as Enquiry;
			window.location.href = enquiryMailto(contact.email, enquiry, t.form.subject);
			status = 'opened';
			return;
		}

		sending = true;
		status = '';
		try {
			const response = await fetch(contact.formEndpoint, {
				method: 'POST',
				body: data,
				headers: { Accept: 'application/json' }
			});
			if (!response.ok) throw new Error(`Form service returned ${response.status}`);
			form.reset();
			status = 'sent';
		} catch {
			status = 'failed';
		} finally {
			sending = false;
		}
	}
</script>

<form method="post" class="space-y-5" onsubmit={send}>
	{#each fields as field (field.name)}
		<label class="block label">
			{field.label}
			<input
				name={field.name}
				type={field.type}
				autocomplete={field.autocomplete}
				required={field.required}
				class={[inputClass, 'font-sans text-base normal-case']}
			/>
		</label>
	{/each}
	<label class="block label">
		{t.form.message}
		<textarea
			name="message"
			rows="5"
			required
			class={[inputClass, 'font-sans text-base normal-case']}></textarea>
	</label>
	<p class="text-sm">
		{t.form.consent}
		<a href={localize('/privacy', locale)} class="underline underline-offset-4">
			{t.footer.privacy}
		</a>
	</p>
	<button
		type="submit"
		disabled={sending}
		class="pill pill-solid cursor-pointer disabled:opacity-60"
	>
		{sending ? t.form.sending : t.form.send}
	</button>
	<p role="status">
		{status && t.form[status]}
		{status === 'failed' ? contact.email : ''}
	</p>
</form>
