import { writable, derived } from 'svelte/store';
import { browser } from '$app/environment';
import { en, type Dictionary } from './en';
import { ja } from './ja';

type Locale = 'en' | 'ja';

const locales: Record<string, Dictionary> = {
	en,
	ja,
};

function getInitialLocale(): Locale {
	if (!browser) return 'en';
	const browserLang = navigator.language.split('-')[0];
	return browserLang in locales ? (browserLang as Locale) : 'en';
}

export const locale = writable<Locale>(getInitialLocale());

export function setLocale(newLocale: Locale) {
	locale.set(newLocale);
}

export const t = derived(locale, ($locale) => {
	return locales[$locale] ?? en;
});
