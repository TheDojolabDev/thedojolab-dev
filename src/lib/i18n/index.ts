import { en, type Messages } from './en';
import { fr } from './fr';
import { nl } from './nl';

// In the order the language switcher shows them
export const locales = ['en', 'nl', 'fr'] as const;
export type Locale = (typeof locales)[number];
export type { Messages };

export const messages: Record<Locale, Messages> = { en, nl, fr };
export const languageNames: Record<Locale, string> = {
	en: 'English',
	nl: 'Nederlands',
	fr: 'Français'
};

export const toLocale = (param: string | undefined): Locale =>
	locales.find((locale) => locale === param) ?? 'en';

// English lives at the root, the others under /nl and /fr
export function localize(path: string, locale: Locale): string {
	if (locale === 'en') return path;
	const rest = path.slice(1);
	return rest.startsWith('#') || !rest ? `/${locale}${rest}` : `/${locale}/${rest}`;
}
