<script lang="ts">
	import Button from '$lib/components/Button.svelte';
	import Card from '$lib/components/Card.svelte';
	import { t } from '$lib/i18n';

	const recentBooks = [
		{ id: 1, title: 'The Art of Programming', progress: 75 },
		{ id: 2, title: 'Svelte Handbook', progress: 33 },
		{ id: 3, title: 'Modern CSS', progress: 90 }
	];
</script>

<svelte:head>
	<title>{$t.dashboard} - StudyApp</title>
</svelte:head>

<section class="welcome">
	<h1>{$t.dashboardTitle}</h1>
	<p>{$t.dashboardSubtitle}</p>
	<Button href="/import" size="lg">{$t.importNewBook}</Button>
</section>

<section class="continue-studying">
	<h2>{$t.continueStudying}</h2>
	<div class="grid">
		{#each recentBooks as book}
			<Card>
				<div class="book-card">
					<h3>{book.title}</h3>
					<p>{$t.progress}: {book.progress}%</p>
					<div class="progress-bar-container">
						<div class="progress-bar" style="width: {book.progress}%" />
					</div>
					<div class="actions">
						<Button href={`/study/${book.id}`} size="sm">{$t.study}</Button>
					</div>
				</div>
			</Card>
		{/each}
	</div>
</section>

<style>
	.welcome {
		text-align: center;
		padding: 3rem 0;
		margin-bottom: 3rem;
		border-bottom: 1px solid var(--border);
	}

	.welcome h1 {
		font-size: 2.5rem;
		font-weight: 700;
		margin-bottom: 0.5rem;
	}

	.welcome p {
		font-size: 1.125rem;
		color: var(--muted-foreground);
		margin-bottom: 1.5rem;
	}

	.continue-studying h2 {
		font-size: 1.75rem;
		font-weight: 600;
		margin-bottom: 1.5rem;
	}

	.grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
		gap: 1.5rem;
	}

	.book-card h3 {
		font-size: 1.25rem;
		font-weight: 600;
		margin-bottom: 1rem;
	}

	.book-card p {
		color: var(--muted-foreground);
		margin-bottom: 1rem;
	}

	.progress-bar-container {
		height: 8px;
		width: 100%;
		background-color: var(--secondary);
		border-radius: 999px;
		margin-bottom: 1.5rem;
		overflow: hidden;
	}

	.progress-bar {
		height: 100%;
		background-color: var(--primary);
		border-radius: 999px;
	}

	.actions {
		display: flex;
		justify-content: flex-end;
	}
</style>
