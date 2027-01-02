<script lang="ts">
	import { page } from '$app/state';
	import LoaderCircle from '@lucide/svelte/icons/loader-circle';
	import { tick } from 'svelte';
	import { attachmentTypes, isAllowedAttachment } from '#lib/attachment.ts';
	import { localize, messages, toLocale } from '#lib/i18n/index.ts';
	/* eslint-disable svelte/no-navigation-without-resolve -- plain root path; no base path configured */
	import { contact } from '#lib/content.ts';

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

	const inputClass =
		'border-ink mt-2 block w-full border bg-white px-4 py-3 font-sans text-base normal-case user-invalid:border-red-700 user-invalid:border-2 disabled:bg-paper disabled:text-ink/60';

	let status = $state<'idle' | 'sending' | 'sent' | 'failed'>('idle');
	// Where the reply will go, shown in the confirmation
	let sentTo = $state('');
	let confirmation = $state<HTMLDivElement>();
	let form = $state<HTMLFormElement>();

	let badAttachment = $state(false);

	// A custom validity message stops the form from being sent
	function checkAttachment(event: Event) {
		const input = event.currentTarget as HTMLInputElement;
		const file = input.files?.[0];
		badAttachment = !!file && !isAllowedAttachment(file);
		input.setCustomValidity(badAttachment ? t.form.attachmentInvalid : '');
	}

	async function send(event: SubmitEvent) {
		event.preventDefault();
		// Read before the fields are disabled, which would leave them out
		const data = new FormData(event.currentTarget as HTMLFormElement);

		status = 'sending';
		try {
			const response = await fetch('/api/contact', {
				method: 'POST',
				body: data,
				// Leaves time to upload an attachment on a slow connection
				signal: AbortSignal.timeout(60_000)
			});
			if (!response.ok) throw new Error(`Contact form returned ${response.status}`);
			sentTo = data.get('email') as string;
			status = 'sent';
			await tick();
			// Also scrolls it into view and has screen readers announce it
			confirmation?.focus();
		} catch {
			status = 'failed';
		}
	}

	async function writeAnother() {
		status = 'idle';
		await tick();
		form?.querySelector<HTMLInputElement>('input[name="name"]')?.focus();
	}
</script>

{#if status === 'sent'}
	<div bind:this={confirmation} tabindex="-1" class="self-start bg-paper p-8">
		<h2 class="text-xl">{t.form.sentTitle}</h2>
		<p class="mt-4">{t.form.sent}</p>
		<p class="font-medium break-all">{sentTo}</p>
		<button type="button" class="pill pill-outline mt-8 cursor-pointer" onclick={writeAnother}>
			{t.form.another}
		</button>
	</div>
{:else}
	<form bind:this={form} method="post" class="self-start" onsubmit={send}>
		<fieldset class="space-y-5" disabled={status === 'sending'}>
			<!-- A trap for bots: people never see or reach it -->
			<input name="website" tabindex="-1" autocomplete="off" aria-hidden="true" class="hidden" />
			{#each fields as field (field.name)}
				<label class="block label">
					{field.label}
					<input
						name={field.name}
						type={field.type}
						autocomplete={field.autocomplete}
						required={field.required}
						maxlength={field.name === 'email' ? 254 : 200}
						class={inputClass}
					/>
				</label>
			{/each}
			<label class="block label">
				{t.form.message}
				<textarea name="message" rows="5" required maxlength="5000" class={inputClass}></textarea>
			</label>
			<div>
				<label class="block label">
					{t.form.attachment}
					<input
						name="attachment"
						type="file"
						accept={attachmentTypes.join(',')}
						aria-describedby="attachment-hint"
						onchange={checkAttachment}
						class={[inputClass, 'file:mr-4 file:cursor-pointer']}
					/>
				</label>
				<p
					id="attachment-hint"
					class={['mt-2 text-sm', badAttachment && 'font-medium text-red-700']}
				>
					{badAttachment ? t.form.attachmentInvalid : t.form.attachmentHint}
				</p>
			</div>
			<p class="text-sm">
				{t.form.consent}
				<a href={localize('/privacy', locale)} class="underline underline-offset-4">
					{t.footer.privacy}
				</a>
			</p>
			{#if status === 'failed'}
				<div role="alert" class="bg-paper p-8">
					<p>
						{t.form.failed}
						<a href="mailto:{contact.email}" class="underline underline-offset-4">
							{contact.email}
						</a>
					</p>
				</div>
			{/if}
			<button type="submit" class="pill pill-solid cursor-pointer gap-3 disabled:cursor-wait">
				{#if status === 'sending'}
					<LoaderCircle class="size-5 motion-safe:animate-spin" aria-hidden="true" />
					{t.form.sending}
				{:else}
					{t.form.send}
				{/if}
			</button>
		</fieldset>
	</form>
{/if}
