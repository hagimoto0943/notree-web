<script lang="ts">
	import { page } from '$app/stores';
	import { t, setLocale, locale } from '$lib/i18n';
	import ThemeToggle from './ThemeToggle.svelte';
</script>

<aside class="sidebar">
	<a href="/" class="logo">
		<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M16.5 6.5l-11 11" />
            <path d="M16.5 17.5l-11-11" />
        </svg>
	</a>

	<nav class="main-nav">
		<a href="/" class="nav-item" class:active={$page.url.pathname === '/'} title={$t.dashboard}>
			<!-- Home Icon -->
			<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>
			<span class="label">{$t.dashboard}</span>
		</a>
		<a href="/import" class="nav-item" class:active={$page.url.pathname === '/import'} title={$t.import}>
			<!-- Upload Icon -->
			<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" x2="12" y1="3" y2="15" /></svg>
			<span class="label">{$t.import}</span>
		</a>
		<a href="/study" class="nav-item" class:active={$page.url.pathname.startsWith('/study')} title={$t.study}>
			<!-- Book Icon -->
			<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" /></svg>
			<span class="label">{$t.study}</span>
		</a>
	</nav>

	<div class="controls">
        <div class="lang-switcher">
            <button on:click={() => setLocale('en')} class:active={$locale === 'en'}>EN</button>
            <button on:click={() => setLocale('ja')} class:active={$locale === 'ja'}>JA</button>
        </div>
		<ThemeToggle />
	</div>
</aside>

<style>
	.sidebar {
		display: flex;
		flex-direction: column;
		align-items: center;
		width: 5rem; /* Compact width */
		height: 100vh;
		padding: 1.5rem 0;
		border-right: 1px solid var(--border);
		background-color: var(--background);
		transition: width 0.3s ease;
	}
    .sidebar:hover {
        width: 16rem; /* Expanded width on hover */
    }

	.logo {
		margin-bottom: 2rem;
		color: var(--foreground);
	}

	.main-nav {
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
        width: 100%;
	}

	.nav-item {
		display: flex;
		align-items: center;
		height: 3.5rem;
		padding: 0 1.5rem; /* Consistent padding */
		gap: 1.25rem;
		color: var(--muted-foreground);
		text-decoration: none;
		transition: color 0.2s;
        position: relative;
        overflow: hidden;
        white-space: nowrap;
	}
    
    .nav-item svg {
        width: 24px;
        height: 24px;
        flex-shrink: 0;
    }

	.nav-item:hover {
		color: var(--foreground);
	}

	.nav-item.active {
		color: var(--primary);
        background-color: var(--accent);
	}

    /* Label animation */
    .label {
        opacity: 0;
        transition: opacity 0.2s ease 0.1s;
    }
    .sidebar:hover .label {
        opacity: 1;
    }

	.controls {
		margin-top: auto;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 0.5rem;
        /* Hide controls until sidebar is hovered */
        opacity: 0;
        transition: opacity 0.2s ease 0.1s;
	}
    .sidebar:hover .controls {
        opacity: 1;
    }
    .lang-switcher {
		display: flex;
		align-items: center;
		background-color: var(--secondary);
		border-radius: var(--radius);
		padding: 0.25rem;
	}
	.lang-switcher button {
		border: none;
		background: none;
		padding: 0.25rem 0.75rem;
		border-radius: calc(var(--radius) - 4px);
		font-size: 0.875rem;
		font-weight: 500;
		cursor: pointer;
		color: var(--muted-foreground);
		transition: all 0.2s;
	}
	.lang-switcher button.active {
		background-color: var(--background);
		color: var(--foreground);
		box-shadow: 0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1);
	}
</style>
