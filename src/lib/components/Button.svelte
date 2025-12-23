<script lang="ts">
	type Variant = 'primary' | 'secondary' | 'ghost';
    type Size = 'default' | 'sm' | 'lg' | 'icon';

	let {
		variant = 'primary' as Variant,
        size = 'default' as Size,
		href = undefined as string | undefined,
		...rest
	} = $props<{
		variant?: Variant,
        size?: Size,
		href?: string,
	}>();
</script>

{#if href}
	<a {href} class="button {variant} {size}" {...rest}>
		<slot />
	</a>
{:else}
	<button class="button {variant} {size}" {...rest}>
		<slot />
	</button>
{/if}

<style>
	.button {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		border-radius: var(--radius);
		font-weight: 500;
		transition: all 0.2s;
        white-space: nowrap;
        border: 1px solid transparent;
	}

    /* Variants */
    .primary {
        background-color: var(--primary);
        color: var(--primary-foreground);
        border-color: var(--primary);
    }
    .primary:hover {
        background-color: var(--primary);
        opacity: 0.9;
    }

    .secondary {
        background-color: var(--secondary);
        color: var(--secondary-foreground);
        border-color: var(--border);
    }
    .secondary:hover {
        background-color: var(--muted);
    }

    .ghost {
        background-color: transparent;
        color: var(--primary);
    }
    .ghost:hover {
        background-color: var(--accent);
    }


    /* Sizes */
    .default {
        height: 40px;
		padding: 0 1rem;
        font-size: 1rem;
    }
    .sm {
        height: 36px;
        padding: 0 0.75rem;
        font-size: 0.875rem;
    }
    .lg {
        height: 44px;
        padding: 0 1.25rem;
        font-size: 1.125rem;
    }
    .icon {
        height: 40px;
        width: 40px;
    }
</style>
