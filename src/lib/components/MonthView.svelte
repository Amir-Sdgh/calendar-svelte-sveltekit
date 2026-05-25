<script lang="ts">
	import { getMonthDays } from '$lib/calendar-logic';
	import { format, isSameMonth, isToday, isSameDay } from 'date-fns';

	interface CalendarEvent {
		id: string;
		title: string;
		date: Date;
	}

	let { currentDate, events, onAddEvent, onUpdateEvent, onDeleteEvent }: { 
		currentDate: Date, 
		events: CalendarEvent[], 
		onAddEvent: (title: string, date: Date) => void,
		onUpdateEvent: (id: string, title: string) => void,
		onDeleteEvent: (id: string) => void // NEU
	} = $props();

	let days = $derived(getMonthDays(currentDate));

	const handleEventClick = (e: MouseEvent, event: CalendarEvent) => {
		e.stopPropagation();
		const newTitle = prompt("Event bearbeiten:", event.title);
		if (newTitle) onUpdateEvent(event.id, newTitle);
	};
</script>

<div class="grid grid-cols-7 border-l border-t">
	{#each ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'] as day}
		<div class="bg-gray-50 border-b border-r p-2 text-center font-bold text-gray-700">{day}</div>
	{/each}

	{#each days as day}
		<div onclick={() => { const t = prompt("Neu:"); if(t) onAddEvent(t, day) }}
			class="h-32 cursor-pointer border-b border-r p-2 transition-colors hover:bg-gray-50 
            { !isSameMonth(day, currentDate) ? 'bg-gray-100 text-gray-400' : 'bg-white' }">
			
			<span class="text-sm {isToday(day) ? 'font-bold text-blue-600' : 'text-gray-700'}">{format(day, 'd')}</span>

			<div class="mt-1 flex flex-col gap-1 overflow-y-auto max-h-20">
				{#each events.filter(e => isSameDay(new Date(e.date), day)) as event}
					<div onclick={(e) => handleEventClick(e, event)}
						class="group relative truncate rounded bg-blue-500 p-1 text-[10px] text-white shadow-sm hover:bg-blue-600">
						{event.title}
						<button 
							onclick={(e) => {
								e.stopPropagation();
								if(confirm("Löschen?")) onDeleteEvent(event.id);
							}}
							class="absolute right-0 top-0 h-full hidden group-hover:flex items-center bg-red-600 px-1 rounded-r-sm">
							✕
						</button>
					</div>
				{/each}
			</div>
		</div>
	{/each}
</div>