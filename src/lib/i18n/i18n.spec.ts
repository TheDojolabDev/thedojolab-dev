import { describe, expect, it } from 'vitest';
import { localize, messages } from './index';

// Every string has a place, such as "faqs.3.answer"
const keys = (value: unknown, path = ''): string[] =>
	typeof value === 'object' && value
		? Object.entries(value).flatMap(([key, child]) => keys(child, `${path}.${key}`))
		: [path];

describe('translations', () => {
	it.each(['nl', 'fr'] as const)('%s has the same texts as English', (locale) => {
		expect(keys(messages[locale])).toEqual(keys(messages.en));
	});

	it('prefixes links for the other languages', () => {
		expect(localize('/', 'en')).toBe('/');
		expect(localize('/', 'nl')).toBe('/nl');
		expect(localize('/#founder', 'fr')).toBe('/fr#founder');
		expect(localize('/cases', 'nl')).toBe('/nl/cases');
	});
});
