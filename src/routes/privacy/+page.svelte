<script lang="ts">
	import Seo from '#lib/components/Seo.svelte';
	import { company, contact } from '#lib/content.ts';

	// Have this checked before going live, and add any new provider (hosting, forms, booking)
	const sections = [
		{
			title: 'Who is responsible',
			text: `${company.legalName}, ${company.street}, ${company.city}, ${company.country}. VAT ${company.vat}.`
		},
		{
			title: 'What we collect and why',
			text: 'Your name, email address, company and anything you send us, such as a message or an RFP. We use it to answer you, plan a call and prepare a proposal.'
		},
		{
			title: 'Legal basis',
			text: 'Our legitimate interest in answering business enquiries and, when you ask for a proposal, taking steps at your request before a contract.'
		},
		{
			title: 'Who receives it',
			text: 'Our email, calendar and hosting providers, who process it for us. We use Google for email and calendar. Google may process data outside the European Economic Area, using safeguards such as the EU-US Data Privacy Framework and standard contractual clauses.'
		},
		{
			title: 'How long we keep it',
			text: 'Up to 12 months after our last contact. If you become a client, our contract and legal record-keeping duties apply.'
		},
		{
			title: 'Your rights',
			text: 'You can ask to see, correct or delete your data, restrict its use or object to it. You can also complain to the Belgian Data Protection Authority.'
		}
	];
</script>

<Seo
	title="Privacy notice | The Dojolab"
	description="How The Dojolab BV handles the personal data you send us."
/>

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
