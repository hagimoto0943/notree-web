<script lang="ts">
	import { theme } from '$lib/stores/theme';
	import { t } from '$lib/i18n';
	import Button from '$lib/components/Button.svelte';
	import Dropdown from '$lib/components/Dropdown.svelte';
	import { browser } from '$app/environment';

	let displayTheme: 'light' | 'dark' = 'light';

	// This reactive block determines which icon to display
	$: if (browser) {
		if ($theme === 'system') {
			displayTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
		} else {
			displayTheme = $theme;
		}
	}
</script>

<Dropdown>
	<div slot="trigger">
		<Button variant="ghost" size="icon" aria-label="Toggle theme">
			{#if displayTheme === 'light'}
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="24"
					height="24"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					class="sun"
				>
					<title>Light Mode</title>
					<circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line
						x1="12"
						y1="21"
						x2="12"
						y2="23"
					/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line
						x1="18.36"
						y1="18.36"
						x2="19.78"
						y2="19.78"
					/><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line
						x1="4.22"
						y1="19.78"
						x2="5.64"
						y2="18.36"
					/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
				</svg>
			{:else}
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="24"
					height="24"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					class="moon"
				>
					<title>Dark Mode</title>
					<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
				</svg>
			{/if}
		</Button>
	</div>
	<div slot="content" class="dropdown-content">
		<button class="item" on:click={() => theme.set('light')}>{$t.light}</button>
		<button class="item" on:click={() => theme.set('dark')}>{$t.dark}</button>
		<button class="item" on:click={() => theme.set('system')}>{$t.system}</button>
	</div>
</Dropdown>

<style>
	.dropdown-content {
		display: flex;
		flex-direction: column;
		gap: 0.25rem;
	}
	.item {
		width: 100%;
		padding: 0.5rem 1rem;
		border: none;
		background: none;
		text-align: left;
		border-radius: calc(var(--radius) - 4px);
		cursor: pointer;
		color: var(--popover-foreground);
	}
	.item:hover {
		background-color: var(--accent);
	}
</style>
