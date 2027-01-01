import openaiLogo from '@lobehub/icons-static-svg/icons/openai.svg';
import Accessibility from '@lucide/svelte/icons/accessibility';
import Activity from '@lucide/svelte/icons/activity';
import Banknote from '@lucide/svelte/icons/banknote';
import Blocks from '@lucide/svelte/icons/blocks';
import Bot from '@lucide/svelte/icons/bot';
import Bug from '@lucide/svelte/icons/bug';
import Car from '@lucide/svelte/icons/car';
import ChartLine from '@lucide/svelte/icons/chart-line';
import ClipboardList from '@lucide/svelte/icons/clipboard-list';
import Component from '@lucide/svelte/icons/component';
import DatabaseZap from '@lucide/svelte/icons/database-zap';
import Factory from '@lucide/svelte/icons/factory';
import FileCode from '@lucide/svelte/icons/file-code';
import FlaskConical from '@lucide/svelte/icons/flask-conical';
import Gauge from '@lucide/svelte/icons/gauge';
import Hammer from '@lucide/svelte/icons/hammer';
import HeartPulse from '@lucide/svelte/icons/heart-pulse';
import KeyRound from '@lucide/svelte/icons/key-round';
import Landmark from '@lucide/svelte/icons/landmark';
import ListChecks from '@lucide/svelte/icons/list-checks';
import LockOpen from '@lucide/svelte/icons/lock-open';
import MapPin from '@lucide/svelte/icons/map-pin';
import Mic from '@lucide/svelte/icons/mic';
import PencilRuler from '@lucide/svelte/icons/pencil-ruler';
import Rocket from '@lucide/svelte/icons/rocket';
import Search from '@lucide/svelte/icons/search';
import Server from '@lucide/svelte/icons/server';
import ShieldAlert from '@lucide/svelte/icons/shield-alert';
import ShieldCheck from '@lucide/svelte/icons/shield-check';
import Timer from '@lucide/svelte/icons/timer';
import Umbrella from '@lucide/svelte/icons/umbrella';
import UserCheck from '@lucide/svelte/icons/user-check';
import WifiOff from '@lucide/svelte/icons/wifi-off';
import Workflow from '@lucide/svelte/icons/workflow';
import Zap from '@lucide/svelte/icons/zap';
import {
	siAngular,
	siBun,
	siChromatic,
	siClaude,
	siGithubcopilot,
	siGooglegemini,
	siNextdotjs,
	siNuxt,
	siPnpm,
	siReact,
	siRust,
	siStorybook,
	siSvelte,
	siTailwindcss,
	siTypescript,
	siVite,
	siVitest,
	siVuedotjs
} from 'simple-icons';
import playwrightLogo from '#lib/assets/playwright.svg';

// TODO: replace the booking link with a real scheduling page before going live.
const email = 'thedojolab.dev@gmail.com';

export const company = {
	name: 'The Dojolab',
	legalName: 'The Dojolab BV',
	street: 'Leuricock 77',
	city: '8560 Wevelgem',
	country: 'Belgium',
	vat: 'BE0802981044',
	register: 'RPR Gent, afdeling Kortrijk',
	peppol: '0208:0802981044'
};

export const contact = {
	email,
	booking: `mailto:${email}?subject=30-minute%20call`,
	rfp: `mailto:${email}?subject=RFP%20submission`,
	// URL of a form service (e.g. Formspree). While empty, the form opens the visitor's email app.
	formEndpoint: ''
};

// Live address without a trailing slash; link previews use it
export const siteUrl: string = 'https://dojolab.dev';

// Put the photo in static/ and set its path here, e.g. '/vuong.jpg'
export const founderPhoto = '/vuong.jpg';

export const navigation = [
	{ label: 'Introduction', href: '/#introduction' },
	{ label: 'Engagements', href: '/#engagements' },
	{ label: 'Software factory', href: '/#software-factory' },
	{ label: 'Sectors', href: '/#sectors' },
	{ label: 'Founder', href: '/#founder' },
	{ label: 'Cases', href: '/cases' },
	{ label: 'How we work', href: '/how-we-work' },
	{ label: 'Contact', href: '/contact' }
];

export const standards = [
	{
		label: 'Built to support your obligations under',
		items: [
			{ name: 'GDPR', href: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj' },
			{ name: 'NIS2', href: 'https://eur-lex.europa.eu/eli/dir/2022/2555/oj' },
			{
				name: 'European Accessibility Act',
				href: 'https://eur-lex.europa.eu/eli/dir/2019/882/oj'
			},
			{ name: 'European AI Act', href: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj' }
		]
	},
	{
		label: 'Guided by',
		items: [
			{ name: 'OWASP', href: 'https://owasp.org/' },
			{ name: 'ISO 27001', href: 'https://www.iso.org/standard/27001' }
		]
	}
];

export const pillars = [
	{
		title: 'Product engineering',
		icon: Blocks,
		text: 'We take care of your frontend and what it needs to run. Your core backend and database stay yours.'
	},
	{
		title: 'Zero lock-in',
		icon: LockOpen,
		text: 'Your code, standard tooling and a documented exit path. We receive no vendor commissions: we choose the technology that fits you.'
	},
	{
		title: 'Expert level',
		icon: UserCheck,
		text: 'A frontend technical expert and design authority, amplified by AI agents.'
	},
	{
		title: 'Operating in the EU',
		icon: MapPin,
		text: 'We work under the same EU rules you do.'
	}
];

export const topics = [
	{ name: 'Secure authentication', icon: KeyRound },
	{ name: 'Supply chain attacks', icon: ShieldAlert },
	{ name: 'Core Web Vitals', icon: Gauge },
	{ name: 'Demanding SLAs', icon: Timer },
	{ name: 'Backend for frontend', icon: Server },
	{ name: 'Infrastructure as code', icon: FileCode },
	{ name: 'Design systems', icon: Component },
	{ name: 'Accessibility audits and fixes', icon: Accessibility },
	{ name: 'Test automation and quality gates', icon: FlaskConical },
	{ name: 'Observability and performance monitoring', icon: ChartLine },
	{ name: 'Offline capabilities and resilience on flaky Wi-Fi', icon: WifiOff },
	{ name: 'Frontend caching', icon: DatabaseZap }
];

export const tools: { title: string; path?: string; src?: string }[] = [
	siVite,
	siVitest,
	// Official logo, copied from the playwright-core package (Apache-2.0)
	{ title: 'Playwright', src: playwrightLogo },
	siStorybook,
	siChromatic,
	siSvelte,
	siReact,
	siAngular,
	siVuedotjs,
	siNuxt,
	siNextdotjs,
	siTypescript,
	siTailwindcss,
	siPnpm,
	siBun,
	siRust,
	siClaude,
	// Simple Icons no longer ships the OpenAI logo
	{ title: 'OpenAI', src: openaiLogo },
	siGithubcopilot,
	siGooglegemini
];

export const engagements = [
	{
		id: 'scopelab',
		name: 'Scopelab',
		icon: Search,
		situation: "Modernize or rewrite? You're not sure",
		summary:
			'Improve it or start again? We analyze your frontend and give you a clear recommendation: modernize what you have, or rewrite it to be AI-ready. If a rewrite is necessary, we deliver it in stages, so your app stays live.',
		duration: '3 – 5 days',
		investment: '€5 – 10k (excl. VAT)',
		deliverable:
			'Code report with architecture plan, a modernization strategy, a cost and effort estimate and a recommended tech stack aligned with your current ecosystem',
		audience: 'Architects and managers who are considering a modernization trajectory'
	},
	{
		id: 'pilot-build',
		name: 'Pilot build',
		icon: Rocket,
		situation: 'You need proof before the big budget',
		summary:
			'Do you need to validate an idea or win an RFP? Are you new to working with us? Start small: a fixed scope, limited risk and a clear view of how we work.',
		duration: '4 – 8 weeks',
		investment: '€30 – 60k (excl. VAT)',
		deliverable:
			'Git repository, GitHub Actions, ADRs, architecture diagram, Docker Compose file, an online link to try it out, a runbook, knowledge transfer and two weeks of support after handover',
		audience: 'Executives, program managers, technical leads, decision makers'
	},
	{
		id: 'modernization-lab',
		name: 'Modernization lab',
		icon: Hammer,
		situation: 'You know what you want to build',
		note: 'Based on RFP or after scoping',
		featured: true,
		summary: 'We modernize your whole frontend, while you focus on the systems behind it.',
		duration: 'To be scoped',
		investment: 'Fixed price, to be scoped (excl. VAT)',
		deliverable:
			'Production-ready, AI-ready, highly secure and performant frontend + handover to your team or onboarding in our software factory',
		audience: 'Executives, program managers, decision makers'
	},
	{
		id: 'stagelab',
		name: 'Stagelab',
		icon: Mic,
		situation: 'Your architects need up-to-date insights',
		summary:
			'A technical keynote with practical insights that help your architects make important decisions.',
		duration: '1 hour keynote with industry insights + Q&A',
		investment: '€5k non-recorded, €7.5k recorded (excl. VAT), plus travel outside Belgium',
		deliverable: 'Keynote, notes, source material and Q&A',
		audience:
			'Architects, conferences, knowledge sharing events, hackathons, business events and more'
	}
];

export const workflow = [
	{
		label: 'Phase 1',
		title: 'Figure it out',
		summary:
			'We take stock of what you have, design the improvements with your people and agree on the scope.',
		timing: 'Scopelab: 3 – 5 days',
		get: 'A stock take with the starting numbers, Figma designs, a scope and a plan.',
		offers: 'Starts in Scopelab. Included in Pilot build and Modernization lab.',
		steps: [
			{
				name: 'Take stock',
				icon: ClipboardList,
				text: 'We map what you have and decide what to keep, rebuild or remove. We also measure speed, accessibility and usage, so we can prove it got better.'
			},
			{
				name: 'Level up the UX',
				icon: PencilRuler,
				text: 'While rebuilding, we identify and fix problems in the user experience. We run workshops in Figma, and your people refine the designs with us until they are right.'
			},
			{
				name: 'Lock the scope',
				icon: ListChecks,
				text: 'We select the features that matter and agree on when they are complete. That is what we build.'
			}
		]
	},
	{
		label: 'Phase 2',
		title: 'Build it',
		summary:
			'We build in small steps with AI agents and expert review, so you can try working software early.',
		timing: 'Pilot build: 4 – 8 weeks. Modernization lab: scoped per project.',
		get: 'Working software you can try early, mocks from the contract, a CI/CD pipeline and Playwright tests.',
		offers: 'Pilot build (one slice) and Modernization lab (the whole app).',
		steps: [
			{
				name: 'Contract first',
				icon: FileCode,
				text: 'We agree on the data contract up front and generate mocks from it, so the frontend never waits for the backend. Switching from mock data to your real data is a simple setting.'
			},
			{
				name: 'Pipeline from day one',
				icon: Workflow,
				text: 'CI/CD goes up as early as possible, so your business users can try and test the application long before launch.'
			},
			{
				name: 'AI-assisted development',
				icon: Bot,
				text: 'Our AI agents turn the Figma designs into code, so we can deliver quickly. Your production data is never used in prompts, and an expert reviews every change.'
			},
			{
				name: 'Early quality checks',
				icon: Bug,
				text: 'We find bugs during development, not afterwards. Type checks and automated quality checks run in the pipeline from the start, and every feature gets functional tests in Playwright.'
			}
		]
	},
	{
		label: 'Phase 3',
		title: 'Ship it',
		summary: 'We test it thoroughly, you sign off, and we go live and hand over.',
		timing: 'Ends with your sign-off',
		get: 'A release you signed off, plus the code, docs and runbook.',
		offers:
			'Pilot build ends with sign-off and handover. Modernization lab goes all the way live, with the software factory as an option.',
		steps: [
			{
				name: 'Quality check',
				icon: ShieldCheck,
				text: 'Before you sign off, we test it thoroughly: accessibility (automated scans plus keyboard and screen reader tests), performance and Core Web Vitals, security and code quality.'
			},
			{
				name: 'Your sign-off',
				icon: UserCheck,
				text: 'The work is complete when your business has tested and approved it.'
			},
			{
				name: 'Go live and hand over',
				icon: Rocket,
				text: 'We release in stages where possible, with a way to roll back. We keep an eye on it and hand over the code, docs and runbook. We train your team, or run it for you in our software factory.'
			}
		]
	}
];

export const maintenance = [
	{
		title: 'Move into our software factory',
		icon: Factory,
		text: 'Migrate your frontend to our frontend-specific SDLC and we keep it running and secure. We monitor, patch and maintain it according to the agreed SLA.'
	},
	{
		title: 'Or keep your own setup',
		icon: Activity,
		text: 'You stay in control. Give us access to your repository and monitoring tools: we run health checks and raise a support ticket if your frontend goes down.'
	}
];

export const sectors = [
	{ name: 'Government', icon: Landmark },
	{ name: 'Energy', icon: Zap },
	{ name: 'Automotive', icon: Car },
	{ name: 'Finance', icon: Banknote },
	{ name: 'Insurance', icon: Umbrella },
	{ name: 'Healthcare', icon: HeartPulse }
];

export const faqs = [
	{
		question: 'Who owns the code?',
		answer:
			'You do. We build with standard tooling and document the exit path, so you can carry on without us. You get the code, docs and runbook at handover.'
	},
	{
		question: 'Do AI agents see our data?',
		answer:
			'Your production data is never used in prompts. Our agents help write the code, and an expert reviews every change. If you have rules on which AI tools may touch your code, tell us before we start.'
	},
	{
		question: 'Can our app stay live while you modernize it?',
		answer:
			'That is the aim. Where possible, we release in stages with a way to roll back, also when a rewrite is unavoidable.'
	},
	{
		question: 'Do you work with our developers or instead of them?',
		answer:
			'Whichever suits you. We can hand over to your team and train them to work with AI agents on the new codebase, or keep running the frontend for you in our software factory.'
	},
	{
		question: 'Do you touch our backend or database?',
		answer:
			'We take care of your frontend, including its backend for frontend and infrastructure code. Your core backend and database stay yours. We agree on the data contract up front.'
	},
	{
		question: 'Not sure whether to modernize or rewrite?',
		answer:
			'Start with Scopelab. In 3 – 5 days you get a code report, an architecture plan, a modernization strategy and a cost and effort estimate.'
	},
	{
		question: 'Can we send you an RFP?',
		answer:
			'Yes. Use "Submit your RFP", or book a 30-min call first if you want to talk it through.'
	},
	{
		question: 'Can you work on-site?',
		answer: 'Yes. We work on-site or remote, and agree with you what suits your project.'
	},
	{
		question: 'Which languages do you work in?',
		answer: 'Dutch, English and French.'
	}
];

// Typical problems shown on /cases. Keep each one short: the goal is to get a call.
export const cases = [
	{
		title: 'Your frontend is outdated',
		problem:
			'The application still works, but the technology behind it is old. Every change takes longer and security risks grow.',
		help: 'We analyze it and advise whether to modernize or rewrite.'
	},
	{
		title: 'A rewrite feels too risky',
		problem: 'You know the application needs work, but it cannot go offline while you rebuild it.',
		help: 'Where possible, we release in stages, with a way to roll back.'
	},
	{
		title: 'Your team has no time for it',
		problem:
			'Your developers are busy with the backend and daily work, so frontend improvements keep waiting.',
		help: 'We take care of the frontend, while your team focuses on the systems behind it.'
	},
	{
		title: 'A pentest found vulnerabilities',
		problem:
			'Testers reported security issues, such as an access token stored in localStorage, where any injected script can read it.',
		help: 'We move token handling to a backend for frontend, so access tokens stay out of the browser.'
	},
	{
		title: 'The UX slows your users down',
		problem:
			'Simple tasks take too many clicks and too much scrolling. Users lose time and get frustrated.',
		help: 'We redesign the screens in Figma together with your users, so common tasks take fewer steps.'
	},
	{
		title: 'A lost connection breaks the app',
		problem:
			'When the internet drops, users have to restart the application and may lose their work.',
		help: 'We make the app handle a lost connection, keep unsaved work and continue when it is back online.'
	},
	{
		title: 'AI does not pay off',
		problem:
			'Your developers use AI, but without guardrails the code is unreliable and fixing it takes the time you saved.',
		help: 'We add guardrails such as type checks, tests and quality gates in the pipeline, so AI output is checked automatically.'
	},
	{
		title: 'Nobody dares to change the code',
		problem:
			'The code has become tangled, partly written by AI without proper review. A small change can break something else.',
		help: 'We add tests around what matters, then clean up or rebuild the code in stages.'
	}
];
