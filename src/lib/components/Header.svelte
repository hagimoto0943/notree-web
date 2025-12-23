<script lang="ts">
	import { page } from '$app/stores';
	import { t, setLocale, locale } from '$lib/i18n';
	import ThemeToggle from './ThemeToggle.svelte';
</script>

<div class="top-bar">
	<a href="/" class="logo" title="StudyApp">
		<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M16.5 6.5l-11 11" />
            <path d="M16.5 17.5l-11-11" />
        </svg>
		<span class="logo-label">StudyApp</span>
	</a>

	<div class="controls">
		<a href="/" class="nav-item" class:active={$page.url.pathname === '/'} title={$t.dashboard}>
			<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>
		</a>
		<a href="/import" class="nav-item" class:active={$page.url.pathname === '/import'} title={$t.import}>
			<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" x2="12" y1="3" y2="15" /></svg>
		</a>
		<a href="/study" class="nav-item" class:active={$page.url.pathname.startsWith('/study')} title={$t.study}>
			<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" /></svg>
		</a>

		<div class="separator"></div>

		<button class="lang-toggle nav-item" on:click={() => setLocale($locale === 'en' ? 'ja' : 'en')} title="Language">
			{$locale.toUpperCase()}
		</button>
		<div class="nav-item">
			<ThemeToggle />
		</div>
	</div>
</div>

<style>
	.top-bar {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 1rem 2rem;
		z-index: 10;
	}
	.logo {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		font-weight: 600;
		font-size: 1.1rem;
		color: var(--foreground);
		text-decoration: none;
	}
	.controls {
		display: flex;
		align-items: center;
		gap: 0.25rem;
	}
	.nav-item {
		display: flex;
		align-items: center;
		justify-content: center;
		width: 3rem;
		height: 3rem;
		border-radius: var(--radius);
		color: var(--muted-foreground);
		text-decoration: none;
		transition: all 0.2s ease;
		background: none;
		border: none;
		cursor: pointer;
	}
	.nav-item:hover {
		color: var(--foreground);
		background-color: var(--accent);
	}
	.nav-item.active {
		color: var(--primary);
	}
	.nav-item svg {
		width: 22px;
		height: 22px;
	}
	.separator {
		width: 1px;
		height: 24px;
		background-color: var(--border);
		margin: 0 0.5rem;
	}
	.lang-toggle {
		font-weight: 600;
		font-size: 0.8rem;
	}
</style>