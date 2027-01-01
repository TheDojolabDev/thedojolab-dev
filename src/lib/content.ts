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
import Timer from '@lucide/svelte/icons/timer';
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
		title: 'Product Engineering',
		icon: Blocks,
		text: 'We take care of your frontend, including its backend for frontend and infrastructure code. Your core backend and database stay yours.'
	},
	{
		title: 'Zero lock-in',
		icon: LockOpen,
		text: 'Your code, standard tooling and a documented exit path. No vendor kickbacks: we pick the tech that fits you.'
	},
	{
		title: 'Expert-level, no noobs',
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
		id: 'stagelab',
		name: 'Stagelab',
		icon: Mic,
		situation: 'Your architects need the inside track',
		summary:
			'No fairy tales. A technical keynote packed with insights your architects can use to make the big calls.',
		duration: '1 hour keynote with industry insights + Q&A',
		investment: '€5k non-recorded, €7.5k recorded (excl. VAT), plus travel outside Belgium',
		deliverable: 'Keynote, notes, source material and Q&A',
		audience:
			'Architects, conferences, knowledge sharing events, hackathons, business events and more'
	},
	{
		id: 'scopelab',
		name: 'Scopelab',
		icon: Search,
		situation: "Modernize or rewrite? You're not sure",
		summary:
			'Fix it or start fresh? We dig through your frontend and tell you straight: modernize what you have, or go for an AI-ready rewrite. If a rewrite is unavoidable, we ship it piece by piece, so your app stays live.',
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
			'Got an idea to prove or an RFP to win? New to working with us? Try before you go big: fixed scope, limited risk, and you see exactly how we roll.',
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
		situation: 'You know what you want. Now ship it',
		note: 'Based on RFP or after scoping',
		featured: true,
		summary:
			'You know what you want, we build it. Your whole frontend, modernized, while you focus on everything behind it.',
		duration: 'To be scoped',
		investment: 'Fixed price, to be scoped (excl. VAT)',
		deliverable:
			'Production-ready, AI-ready, highly secure and performant frontend + handover to your team or onboarding in our software factory',
		audience: 'Executives, program managers, decision makers'
	}
];

export const workflow = [
	{
		label: 'Phase 1',
		title: 'Figure it out',
		steps: [
			{
				name: 'Take stock',
				icon: ClipboardList,
				text: "We map what you've got and use the 6R method to decide what stays, what gets rebuilt and what hits the bin. We also measure speed, accessibility and usage, so we can prove it got better."
			},
			{
				name: 'Level up the UX',
				icon: PencilRuler,
				text: "We're rebuilding anyway, so we check where the UX hurts and fix it. Otherwise, why bother? We run workshops in Figma and your people iterate on the designs until they click."
			},
			{
				name: 'Lock the scope',
				icon: ListChecks,
				text: "We pick the features that matter and agree what done looks like. Then that's what we build."
			}
		]
	},
	{
		label: 'Phase 2',
		title: 'Build it',
		steps: [
			{
				name: 'Contract first',
				icon: FileCode,
				text: 'We agree on the data contract up front and generate mocks from it, so the frontend never waits for the backend. Flip a switch to go from mock data to your real data.'
			},
			{
				name: 'Pipeline from day one',
				icon: Workflow,
				text: 'CI/CD goes up as early as possible, so your business can click around and test long before launch.'
			},
			{
				name: 'Agents on the keys',
				icon: Bot,
				text: "Those Figma files aren't just pretty pictures. Our AI agents turn them into code, so we move fast. An expert reviews what they write."
			},
			{
				name: 'Shift left',
				icon: Bug,
				text: 'We catch bugs while we build, not after. Type checks, security and accessibility checks run in the pipeline, and every feature gets functional tests in Playwright.'
			}
		]
	},
	{
		label: 'Phase 3',
		title: 'Ship it',
		steps: [
			{
				name: 'You call it done',
				icon: UserCheck,
				text: "It's not done until your business has tested it and said yes."
			},
			{
				name: 'Go live and hand over',
				icon: Rocket,
				text: 'We roll it out, keep an eye on it and hand over the code, docs and runbook. We train your team, or run it for you in our software factory.'
			}
		]
	}
];

export const maintenance = [
	{
		title: 'Move into our software factory',
		icon: Factory,
		text: 'Migrate your frontend to our frontend-specific SDLC and we keep the lights on and the door locked. We monitor, patch and maintain it, and cover the agreed SLA.'
	},
	{
		title: 'Or keep your own setup',
		icon: Activity,
		text: 'Your house, your rules. Give us access to your repository and monitoring tools: we run health checks and raise a support ticket if your frontend goes down.'
	}
];

export const sectors = [
	{ name: 'Government', icon: Landmark },
	{ name: 'Energy', icon: Zap },
	{ name: 'Automotive', icon: Car },
	{ name: 'Finance and insurance', icon: Banknote },
	{ name: 'Healthcare', icon: HeartPulse }
];
