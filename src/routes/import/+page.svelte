<script lang="ts">
	import Button from '$lib/components/Button.svelte';
	import Card from '$lib/components/Card.svelte';
	import { t } from '$lib/i18n';

	let isDragging = false;

	function handleFileSelect(event: Event) {
		const target = event.target as HTMLInputElement;
		if (target.files && target.files.length > 0) {
			// Mock file processing
			console.log('Files selected:', target.files);
			alert(`File "${target.files[0].name}" selected. Processing would start here.`);
		}
	}
</script>

<svelte:head>
	<title>{$t.import} - StudyApp</title>
</svelte:head>

<section>
	<h1>{$t.importTitle}</h1>
	<p>{$t.importSubtitle}</p>

	<Card>
		<div
			class="upload-area"
			class:dragging={isDragging}
			on:dragenter={() => (isDragging = true)}
			on:dragleave={() => (isDragging = false)}
			on:dragover|preventDefault
			on:drop|preventDefault={(e) => {
				isDragging = false;
				if (e.dataTransfer?.files) {
					const fakeEvent = { target: { files: e.dataTransfer.files } };
					handleFileSelect(fakeEvent as unknown as Event);
				}
			}}
		>
			<div class="upload-content">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="48"
					height="48"
					viewBox="0 0 24 24"
					fill="none"
					stroke="currentColor"
					stroke-width="2"
					stroke-linecap="round"
					stroke-linejoin="round"
					class="upload-icon"
				>
					<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
					<polyline points="17 8 12 3 7 8" />
					<line x1="12" x2="12" y1="3" y2="15" />
				</svg>
				<h2>{$t.dragAndDrop}</h2>
				<p>or</p>
				<label for="file-upload">
					<Button variant="secondary">{$t.browseFiles}</Button>
				</label>
				<input
					type="file"
					id="file-upload"
					class="visually-hidden"
					accept=".pdf,.jpg,.jpeg,.png"
					on:change={handleFileSelect}
				/>
			</div>
		</div>
	</Card>
</section>

<style>
	section {
		max-width: 800px;
		margin: 0 auto;
		text-align: center;
	}

	h1 {
		font-size: 2rem;
		font-weight: 600;
		margin-bottom: 0.5rem;
	}

	p {
		color: var(--muted-foreground);
		margin-bottom: 2rem;
	}

	.upload-area {
		border: 2px dashed var(--border);
		border-radius: var(--radius);
		padding: 4rem 2rem;
		transition: border-color 0.2s, background-color 0.2s;
	}

	.upload-area.dragging {
		border-color: var(--primary);
		background-color: var(--secondary);
	}

	.upload-content {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 1rem;
	}

	.upload-icon {
		color: var(--primary);
		margin-bottom: 1rem;
	}

	.upload-content h2 {
		font-size: 1.25rem;
		font-weight: 600;
	}

	.visually-hidden {
		position: absolute;
		width: 1px;
		height: 1px;
		padding: 0;
		margin: -1px;
		overflow: hidden;
		clip: rect(0, 0, 0, 0);
		white-space: nowrap;
		border-width: 0;
	}
</style>
