<script lang="ts">
	import '../app.css';
	import Header from '$lib/components/Header.svelte';
	import { theme } from '$lib/stores/theme';
	import { get } from 'svelte/store';
	import { onMount } from 'svelte';
	import { browser } from '$app/environment';

	// Centralized function to apply the theme
	function applyTheme(value: 'light' | 'dark' | 'system') {
		if (!browser) return;
		const doc = document.documentElement;
		const isDark =
			value === 'dark' ||
			(value === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);

		doc.classList.toggle('dark', isDark);
		document.querySelector('meta[name="color-scheme"]')?.setAttribute('content', isDark ? 'dark' : 'light');
	}

	onMount(() => {
		const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

		// Listener for OS-level theme changes
		const handleSystemThemeChange = () => {
			if (get(theme) === 'system') {
				applyTheme('system');
			}
		};

		mediaQuery.addEventListener('change', handleSystemThemeChange);

		// Subscribe to our Svelte store
		const unsub = theme.subscribe(applyTheme);

		// Cleanup listeners on component destruction
		return () => {
			unsub();
			mediaQuery.removeEventListener('change', handleSystemThemeChange);
		};
	});
</script>

<svelte:head>
	<meta name="color-scheme" content="light dark" />
</svelte:head>

<Header />

<main>
	<slot />
</main>

<style>
	main {
		padding: 6rem 2rem 2rem 2rem; /* Added top padding */
		max-width: 1280px;
		margin: 0 auto;
	}
</style>
