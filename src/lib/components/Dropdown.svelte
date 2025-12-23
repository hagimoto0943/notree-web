<script lang="ts">
	import { onMount } from 'svelte';
	import { fly } from 'svelte/transition';

	let open = false;
	let dropdownElement: HTMLElement;

	onMount(() => {
		const handleClickOutside = (event: MouseEvent) => {
			if (dropdownElement && !dropdownElement.contains(event.target as Node)) {
				open = false;
			}
		};

		document.addEventListener('mousedown', handleClickOutside);
		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
		};
	});
</script>

<div class="dropdown" bind:this={dropdownElement}>
	<div class="trigger" on:click={() => (open = !open)} on:keydown={() => (open = !open)}>
		<slot name="trigger" />
	</div>

	{#if open}
		<div class="content" transition:fly={{ y: -5, duration: 200 }}>
			<slot name="content" />
		</div>
	{/if}
</div>

<style>
	.dropdown {
		position: relative;
		display: inline-block;
	}

	.content {
		position: absolute;
		right: 0;
		top: calc(100% + 0.5rem);
		z-index: 10;
		min-width: 8rem;
		padding: 0.5rem;
		background-color: var(--popover);
		color: var(--popover-foreground);
		border: 1px solid var(--border);
		border-radius: var(--radius);
		box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
	}
</style>
