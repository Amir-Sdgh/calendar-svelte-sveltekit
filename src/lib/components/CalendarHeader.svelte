<script lang="ts">
	import { format } from 'date-fns';
	import { de } from 'date-fns/locale';

	// Svelte 5 nutzt das $props Rune für Parameter
	let { currentDate, onPrev, onNext, setView } = $props();
</script>

<div class="flex items-center justify-between border-b bg-white p-4 text-gray-800">
	<h2 class="text-xl font-bold">
		{format(currentDate, 'MMMM yyyy', { locale: de })}
	</h2>
	<div class="flex gap-2">
		<button onclick={() => setView('month')} class="rounded border px-3 py-1">Monat</button>
		<button onclick={() => setView('week')} class="rounded border px-3 py-1">Woche</button>
		<button onclick={onPrev} class="rounded bg-gray-100 px-3 py-1">{"<"}</button>
		<button onclick={onNext} class="rounded bg-gray-100 px-3 py-1">{">"}</button>
	</div>
</div>