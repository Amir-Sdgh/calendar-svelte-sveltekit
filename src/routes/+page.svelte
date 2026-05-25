<script lang="ts">
	import { addMonths, subMonths } from 'date-fns';
	import CalendarHeader from '$lib/components/CalendarHeader.svelte';
	import MonthView from '$lib/components/MonthView.svelte';

	interface CalendarEvent {
		id: string;
		title: string;
		date: Date;
	}

	let currentDate = $state(new Date());
	let viewMode = $state('month');
	let events = $state<CalendarEvent[]>([]);

	const addEvent = (title: string, date: Date) => {
		events.push({ id: Math.random().toString(36).substring(2, 9), title, date });
	};

	const updateEvent = (id: string, newTitle: string) => {
		const event = events.find(e => e.id === id);
		if (event) event.title = newTitle;
	};

	const deleteEvent = (id: string) => {
		events = events.filter(e => e.id !== id);
	};

	// NEU: Funktion zum Verschieben (Drag & Drop)
	const moveEvent = (id: string, newDate: Date) => {
		const event = events.find(e => e.id === id);
		if (event) {
			// Wissenschaftlicher Hinweis: Direkte Mutation des Proxy-Objekts
			event.date = newDate;
		}
	};
</script>

<div class="min-h-screen bg-gray-100 p-4 md:p-8">
	<div class="mx-auto max-w-7xl overflow-hidden rounded-xl border border-gray-200 bg-white shadow-2xl">
		<CalendarHeader {currentDate} onPrev={() => currentDate = subMonths(currentDate, 1)} onNext={() => currentDate = addMonths(currentDate, 1)} setView={(v: string) => viewMode = v} />
		<MonthView {currentDate} 
				   {events} 
				   onAddEvent={addEvent} 
				   onUpdateEvent={updateEvent}
				   onDeleteEvent={deleteEvent} 
				   onMoveEvent={moveEvent} />
	</div>
</div>