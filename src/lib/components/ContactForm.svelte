<script lang="ts">
	/* eslint-disable svelte/no-navigation-without-resolve -- plain root path; no base path configured */
	import { contact } from '#lib/content.ts';
	import { enquiryMailto, type Enquiry } from '#lib/mailto.ts';

	const fields = [
		{ name: 'name', label: 'Name', type: 'text', autocomplete: 'name', required: true },
		{ name: 'email', label: 'Email', type: 'email', autocomplete: 'email', required: true },
		{
			name: 'company',
			label: 'Company (optional)',
			type: 'text',
			autocomplete: 'organization',
			required: false
		}
	] as const;

	const inputClass =
		'border-acid bg-ink focus-visible:outline-acid mt-2 block w-full border px-4 py-3';

	let status = $state('');
	let sending = $state(false);

	async function send(event: SubmitEvent) {
		event.preventDefault();
		const form = event.currentTarget as HTMLFormElement;
		const data = new FormData(form);

		if (!contact.formEndpoint) {
			const enquiry = Object.fromEntries(data) as unknown as Enquiry;
			window.location.href = enquiryMailto(contact.email, enquiry);
			status = 'Your email app should open with your message. Press send there.';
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
			status = 'Thanks, your message is on its way.';
		} catch {
			status = `That didn't send. Email us at ${contact.email} instead.`;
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
		Message
		<textarea
			name="message"
			rows="5"
			required
			class={[inputClass, 'font-sans text-base normal-case']}></textarea>
	</label>
	<p class="text-sm">
		We use your details to answer your message.
		<a href="/privacy" class="underline underline-offset-4">Privacy notice</a>
	</p>
	<button
		type="submit"
		disabled={sending}
		class="pill cursor-pointer !border-acid bg-acid text-ink hover:bg-ink hover:text-acid focus-visible:outline-acid disabled:opacity-60"
	>
		{sending ? 'Sending…' : 'Send message'}
	</button>
	<p role="status">{status}</p>
</form>
