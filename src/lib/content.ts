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
	vat: 'BE0802981044',
	register: 'RPR Gent, afdeling Kortrijk',
	peppol: '0208:0802981044'
};

export const contact = {
	email,
	// URL of a form service (e.g. Formspree). While empty, the form opens the visitor's email app.
	formEndpoint: ''
};

// Opens the visitor's email app with the subject filled in
export const mailtoSubject = (subject: string) =>
	`mailto:${email}?subject=${encodeURIComponent(subject)}`;

// Live address without a trailing slash; link previews use it
export const siteUrl: string = 'https://dojolab.dev';

// Put the photo in static/ and set its path here, e.g. '/vuong.jpg'
export const founderPhoto = '/vuong.jpg';

// All texts are in src/lib/i18n; the keys below point to them
export const navigation = [
	{ key: 'introduction', path: '/#introduction' },
	{ key: 'engagements', path: '/#engagements' },
	{ key: 'softwareFactory', path: '/#software-factory' },
	{ key: 'sectors', path: '/#sectors' },
	{ key: 'founder', path: '/#founder' },
	{ key: 'cases', path: '/cases' },
	{ key: 'howWeWork', path: '/how-we-work' },
	{ key: 'contact', path: '/contact' }
] as const;

export const standards = [
	{
		key: 'obligations',
		items: [
			{ name: 'GDPR', href: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj' },
			{ name: 'NIS2', href: 'https://eur-lex.europa.eu/eli/dir/2022/2555/oj' },
			{ name: 'European Accessibility Act', href: 'https://eur-lex.europa.eu/eli/dir/2019/882/oj' },
			{ name: 'European AI Act', href: 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj' }
		]
	},
	{
		key: 'guidedBy',
		items: [
			{ name: 'OWASP', href: 'https://owasp.org/' },
			{ name: 'ISO 27001', href: 'https://www.iso.org/standard/27001' }
		]
	}
] as const;

export const pillars = [
	{ key: 'product', icon: Blocks },
	{ key: 'lockin', icon: LockOpen },
	{ key: 'expert', icon: UserCheck },
	{ key: 'eu', icon: MapPin }
] as const;

export const topics = [
	{ key: 'auth', icon: KeyRound },
	{ key: 'supplyChain', icon: ShieldAlert },
	{ key: 'vitals', icon: Gauge },
	{ key: 'sla', icon: Timer },
	{ key: 'bff', icon: Server },
	{ key: 'iac', icon: FileCode },
	{ key: 'designSystems', icon: Component },
	{ key: 'accessibility', icon: Accessibility },
	{ key: 'testing', icon: FlaskConical },
	{ key: 'observability', icon: ChartLine },
	{ key: 'offline', icon: WifiOff },
	{ key: 'caching', icon: DatabaseZap }
] as const;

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
	{ id: 'scopelab', name: 'Scopelab', icon: Search, featured: false },
	{ id: 'pilot-build', name: 'Pilot build', icon: Rocket, featured: false },
	{ id: 'modernization-lab', name: 'Modernization lab', icon: Hammer, featured: true },
	{ id: 'stagelab', name: 'Stagelab', icon: Mic, featured: false }
] as const;

export const workflow = [
	{
		key: 'figure',
		steps: [
			{ key: 'stock', icon: ClipboardList },
			{ key: 'ux', icon: PencilRuler },
			{ key: 'scope', icon: ListChecks }
		]
	},
	{
		key: 'build',
		steps: [
			{ key: 'contract', icon: FileCode },
			{ key: 'pipeline', icon: Workflow },
			{ key: 'agents', icon: Bot },
			{ key: 'shiftLeft', icon: Bug }
		]
	},
	{
		key: 'ship',
		steps: [
			{ key: 'quality', icon: ShieldCheck },
			{ key: 'signOff', icon: UserCheck },
			{ key: 'goLive', icon: Rocket }
		]
	}
] as const;

export const maintenance = [
	{ key: 'factory', icon: Factory },
	{ key: 'own', icon: Activity }
] as const;

export const sectors = [
	{ key: 'government', icon: Landmark },
	{ key: 'energy', icon: Zap },
	{ key: 'automotive', icon: Car },
	{ key: 'finance', icon: Banknote },
	{ key: 'insurance', icon: Umbrella },
	{ key: 'healthcare', icon: HeartPulse }
] as const;

// Order of the cases on /cases
export const cases = [
	'outdated',
	'rewrite',
	'noTime',
	'pentest',
	'ux',
	'offline',
	'ai',
	'tangled'
] as const;
