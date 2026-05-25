<script lang="ts">
	import { getMonthDays } from '$lib/calendar-logic';
	import { format, isSameMonth, isToday, isSameDay } from 'date-fns';

	interface CalendarEvent {
		id: string; title: string; date: Date;
	}

	let { currentDate, events, onAddEvent, onUpdateEvent, onDeleteEvent, onMoveEvent }: { 
		currentDate: Date, events: CalendarEvent[], 
		onAddEvent: (t: string, d: Date) => void,
		onUpdateEvent: (id: string, t: string) => void,
		onDeleteEvent: (id: string) => void,
		onMoveEvent: (id: string, d: Date) => void 
	} = $props();

	let days = $derived(getMonthDays(currentDate));

	// DRAG & DROP HANDLER
	const handleDragStart = (e: DragEvent, id: string) => {
		e.dataTransfer?.setData("eventId", id);
	};

	const handleDrop = (e: DragEvent, date: Date) => {
		e.preventDefault();
		const id = e.dataTransfer?.getData("eventId");
		if (id) onMoveEvent(id, date);
	};
</script>

<div class="grid grid-cols-7 border-l border-t bg-gray-200">
	{#each ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'] as day}
		<div class="bg-gray-50 border-b border-r p-2 text-center font-bold text-gray-700">{day}</div>
	{/each}

	{#each days as day}
	<!-- svelte-ignore a11y_click_events_have_key_events -->
    <!-- svelte-ignore a11y_no_static_element_interactions -->
		<div 
		    
			onclick={() => { const t = prompt("Neu:"); if(t) onAddEvent(t, day) }}
			ondragover={(e) => e.preventDefault()}
			ondrop={(e) => handleDrop(e, day)}
			class="h-32 border-b border-r p-2 transition-colors hover:bg-gray-50 { !isSameMonth(day, currentDate) ? 'bg-gray-100' : 'bg-white' }"
		>
			<span class="text-sm {isToday(day) ? 'font-bold text-blue-600' : 'text-gray-700'}">{format(day, 'd')}</span>

			<div class="mt-1 flex flex-col gap-1 overflow-y-auto max-h-20">
				{#each events.filter(e => isSameDay(new Date(e.date), day)) as event}
					<div 
						draggable="true"
						ondragstart={(e) => handleDragStart(e, event.id)}
						onclick={(e) => { e.stopPropagation(); const n = prompt("Edit:", event.title); if(n) onUpdateEvent(event.id, n); }}
						class="group relative truncate rounded bg-blue-500 p-1 text-[10px] text-white cursor-move hover:bg-blue-600 shadow-sm"
					>
						{event.title}
						<button onclick={(e) => { e.stopPropagation(); onDeleteEvent(event.id); }} class="absolute right-0 top-0 hidden group-hover:block bg-red-600 px-1">✕</button>
					</div>
				{/each}
			</div>
		</div>
	{/each}
</div>