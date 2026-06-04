<script lang="ts">
	let { isOpen, onClose, onSave, initialTitle = "" } = $props();
    // svelte-ignore state_referenced_locally
	let title = $state(initialTitle);

	$effect(() => {
		if (isOpen) title = initialTitle;
	});
</script>

{#if isOpen}
	<!-- svelte-ignore a11y_click_events_have_key_events -->
	<!-- svelte-ignore a11y_no_static_element_interactions -->
	<div class="fixed inset-0 z-50 flex items-center justify-center bg-black/50" onclick={onClose}>
		<div class="w-96 rounded-lg bg-white p-6 shadow-xl text-gray-800" onclick={(e) => e.stopPropagation()}>
			<h2 class="mb-4 text-xl font-bold">{initialTitle ? 'Bearbeiten' : 'Neu'}</h2>
			
			<input
				type="text"
				class="mb-4 w-full rounded border p-2 bg-white"
				bind:value={title} 
			/>

			<div class="flex justify-end gap-2">
				<button onclick={onClose} class="rounded px-4 py-2 hover:bg-gray-100 border">Abbrechen</button>
				<button 
					onclick={() => { onSave(title); onClose(); }} 
					class="rounded bg-blue-600 px-4 py-2 text-white disabled:opacity-50"
					disabled={!title.trim()}
				>
					Speichern
				</button>
			</div>
		</div>
	</div>
{/if}