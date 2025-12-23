<script lang="ts">
	import Button from '$lib/components/Button.svelte';
	import Card from '$lib/components/Card.svelte';
	import { fade } from 'svelte/transition';
	import { t } from '$lib/i18n';

	let question = {
		text: 'In Svelte, what is the purpose of the `$` prefix for store variables in a component?',
		options: [
			'To mark the variable as a special reactive style.',
			'To automatically subscribe to the store and read its value.',
			'To indicate the variable is a server-side only value.',
			'To convert the variable to a Promise.'
		],
		correctAnswer: 1
	};

	let selectedOption: number | null = null;
	let feedback: 'correct' | 'incorrect' | '' = '';
	let submitted = false;

	function handleSubmit() {
		if (selectedOption === null) return;
		submitted = true;
		if (selectedOption === question.correctAnswer) {
			feedback = 'correct';
		} else {
			feedback = 'incorrect';
		}
	}

	function handleNext() {
		// This would load the next question in a real app
		selectedOption = null;
		feedback = '';
		submitted = false;
		alert('Loading next question...');
	}

	function getOptionClass(index: number) {
		if (!submitted) {
			return selectedOption === index ? 'selected' : '';
		}
		if (index === question.correctAnswer) {
			return 'correct';
		}
		if (index === selectedOption && index !== question.correctAnswer) {
			return 'incorrect';
		}
		return '';
	}
</script>

<svelte:head>
	<title>{$t.study} - StudyApp</title>
</svelte:head>

<section>
	<h1>{$t.studySession}</h1>
	<p>{$t.studySubtitle}</p>

	<Card>
		<div class="question-container">
			<p class="question-text">{question.text}</p>

			<div class="options">
				{#each question.options as option, i}
					<button
						class="option"
						class:selected={selectedOption === i}
						class:correct={submitted && i === question.correctAnswer}
						class:incorrect={submitted && i === selectedOption && i !== question.correctAnswer}
						on:click={() => !submitted && (selectedOption = i)}
						disabled={submitted}
					>
						<span class="option-letter">{String.fromCharCode(65 + i)}</span>
						<span class="option-text">{option}</span>
					</button>
				{/each}
			</div>

			<div class="footer">
				{#if submitted}
					<div class="feedback {feedback}" transition:fade>
						{feedback === 'correct' ? $t.correct : $t.incorrect}
					</div>
					<Button on:click={handleNext}>{$t.nextQuestion}</Button>
				{:else}
					<Button on:click={handleSubmit} disabled={selectedOption === null}>{$t.submit}</Button>
				{/if}
			</div>
		</div>
	</Card>
</section>

<style>
	section {
		max-width: 800px;
		margin: 0 auto;
	}

	h1 {
		font-size: 2rem;
		font-weight: 600;
		margin-bottom: 0.5rem;
		text-align: center;
	}

	p {
		color: var(--muted-foreground);
		margin-bottom: 2rem;
		text-align: center;
	}

	.question-text {
		font-size: 1.25rem;
		margin-bottom: 2rem;
		text-align: left;
		line-height: 1.6;
		color: var(--foreground);
	}

	.options {
		display: flex;
		flex-direction: column;
		gap: 1rem;
		margin-bottom: 2rem;
	}

	.option {
		display: flex;
		align-items: center;
		width: 100%;
		padding: 1rem;
		border: 1px solid var(--border);
		border-radius: var(--radius);
		text-align: left;
		cursor: pointer;
		transition: all 0.2s;
		background-color: transparent;
		color: var(--foreground);
	}

	.option:not([disabled]):hover {
		background-color: var(--accent);
	}

	.option.selected:not(.correct):not(.incorrect) {
		border-color: var(--primary);
		background-color: var(--secondary);
	}

	.option .option-letter {
		flex-shrink: 0;
		display: grid;
		place-items: center;
		width: 24px;
		height: 24px;
		border: 1px solid var(--border);
		border-radius: 0.25rem;
		margin-right: 1rem;
		font-size: 0.875rem;
	}

	.option.selected .option-letter {
		border-color: var(--primary);
		color: var(--primary);
	}

	.option.correct {
		border-color: green;
		background-color: hsl(140 100% 97%);
	}
	.option.correct .option-letter {
		border-color: green;
		background-color: green;
		color: white;
	}

	.option.incorrect {
		border-color: red;
		background-color: hsl(0 100% 97%);
	}
	.option.incorrect .option-letter {
		border-color: red;
		background-color: red;
		color: white;
	}

	.footer {
		display: flex;
		justify-content: flex-end;
		align-items: center;
		min-height: 40px;
	}

	.feedback {
		margin-right: auto;
		font-weight: 500;
	}
	.feedback.correct {
		color: green;
	}
	.feedback.incorrect {
		color: red;
	}

	@media (prefers-color-scheme: dark) {
		.option.correct {
			background-color: hsl(140 50% 15%);
		}
		.option.incorrect {
			background-color: hsl(0 50% 15%);
		}
	}
</style>
