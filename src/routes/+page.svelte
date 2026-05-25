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

	const nextMonth = () => (currentDate = addMonths(currentDate, 1));
	const prevMonth = () => (currentDate = subMonths(currentDate, 1));

	const addEvent = (title: string, date: Date) => {
		events.push({
			id: Math.random().toString(36).substring(2, 9),
			title,
			date
		});
	};

	// NEU: Funktion zum Bearbeiten
	const updateEvent = (id: string, newTitle: string) => {
		const event = events.find(e => e.id === id);
		if (event) {
			// In Svelte 5 reicht die direkte Zuweisung des Attributs.
			// Der Proxy erkennt die Änderung im Objekt automatisch.
			event.title = newTitle;
		}
	};
	const deleteEvent = (id: string) => {
		// WISSENSCHAFTLICHER HINWEIS: Reaktive Re-Zuweisung
		// In Svelte 5 triggert die Zuweisung eines gefilterten Arrays 
		// den Proxy, wodurch nur die betroffenen DOM-Teile entfernt werden.
		events = events.filter(e => e.id !== id);
	};
</script>

<div class="min-h-screen bg-gray-100 p-4 md:p-8">
	<div class="mx-auto max-w-7xl overflow-hidden rounded-xl border border-gray-200 bg-white shadow-2xl">
		<CalendarHeader 
			{currentDate} 
			onPrev={prevMonth} 
			onNext={nextMonth} 
			setView={(v: string) => viewMode = v} 
		/>

		{#if viewMode === 'month'}
			<MonthView {currentDate} {events} onAddEvent={addEvent} onUpdateEvent={updateEvent} onDeleteEvent={deleteEvent} />
		{:else}
			<div class="p-20 text-center text-gray-500">
				<p class="text-xl">Wochenansicht (Platzhalter)</p>
			</div>
		{/if}
	</div>
</div>