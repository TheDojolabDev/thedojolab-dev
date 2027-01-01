<script lang="ts">
	import { contact } from '#lib/content.ts';

	// Draft: complete every [bracketed] item and have it checked before going live
	const sections = [
		{
			title: 'Who is responsible',
			text: '[Legal company name, registered address and company number]'
		},
		{
			title: 'What we collect and why',
			text: 'Your name, email address, company and message, used to answer your enquiry.'
		},
		{ title: 'Legal basis', text: '[Legal basis, for example legitimate interest]' },
		{ title: 'Who receives it', text: '[Email provider, form service and hosting provider]' },
		{ title: 'How long we keep it', text: '[Retention period]' },
		{
			title: 'Your rights',
			text: 'You can ask to see, correct or delete your data, or object to its use. You can also complain to the Belgian Data Protection Authority.'
		}
	];
</script>

<svelte:head>
	<title>Privacy notice | The Dojolab</title>
</svelte:head>

<main id="main" tabindex="-1">
	<div class="wrap py-20 md:py-28">
		<h1 class="text-[2.5rem] leading-[1.15]">Privacy notice</h1>
		<div class="mt-10 max-w-2xl space-y-8 text-lg">
			{#each sections as section (section.title)}
				<section>
					<h2 class="text-2xl">{section.title}</h2>
					<p class="mt-3">{section.text}</p>
				</section>
			{/each}
			<p>Questions or requests: {contact.email}</p>
		</div>
	</div>
</main>
