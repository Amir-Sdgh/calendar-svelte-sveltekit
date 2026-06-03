<script lang="ts">
	import { invalidateAll } from '$app/navigation';
	import CalendarHeader from '$lib/components/CalendarHeader.svelte';
	import MonthView from '$lib/components/MonthView.svelte';
	import { addMonths, subMonths } from 'date-fns';

	let { data } = $props();

	let currentDate = $state(new Date());
	let viewMode = $state('month');

	// Hilfsfunktion für Server-Calls (entspricht React Server Actions Aufruf)
	async function runAction(name: string, formData: FormData) {
		await fetch(`?/${name}`, { method: 'POST', body: formData });
		await invalidateAll(); 
	}

	const addEvent = async (title: string, date: Date) => {
		const fd = new FormData();
		fd.append('title', title);
		fd.append('date', date.toISOString());
		await runAction('add', fd);
	};

    const updateEvent = async (id: string, title: string) => {
        const fd = new FormData();
        fd.append('id', id);
        fd.append('title', title);
        await runAction('update', fd);
    };

    const deleteEvent = async (id: string) => {
        const fd = new FormData();
        fd.append('id', id);
        await runAction('delete', fd);
    };
</script>

<div class="min-h-screen bg-gray-100 p-8">
	<div class="mx-auto max-w-7xl overflow-hidden rounded-xl bg-white shadow-2xl border">
		<CalendarHeader 
            {currentDate} 
            onPrev={() => currentDate = subMonths(currentDate, 1)} 
            onNext={() => currentDate = addMonths(currentDate, 1)} 
            setView={(v: string) => viewMode = v} 
        />
        
		<MonthView 
            {currentDate} 
            events={data.events} 
            onAddEvent={addEvent}
            onUpdateEvent={updateEvent}
            onDeleteEvent={deleteEvent}
            onMoveEvent={async (id, d) => {
                const fd = new FormData();
                fd.append('id', id);
                fd.append('date', d.toISOString());
                await fetch(`?/updateDate`, { method: 'POST', body: fd });
                invalidateAll();
            }}
        />
	</div>
</div>