<script lang="ts">
	import { invalidateAll } from '$app/navigation';
	import { addMonths, subMonths } from 'date-fns';
	import CalendarHeader from '$lib/components/CalendarHeader.svelte';
	import MonthView from '$lib/components/MonthView.svelte';
	import EventModal from '$lib/components/EventModal.svelte';

	let { data } = $props();

	let currentDate = $state(new Date());
	let viewMode = $state('month');

	let isModalOpen = $state(false);
	let selectedDate = $state<Date | null>(null);
	let editingEvent = $state<any>(null);

	async function runAction(name: string, formData: FormData) {
		await fetch(`?/${name}`, {
			method: 'POST',
			body: formData
		});
	
		await invalidateAll();
	}

	const openAddModal = (date: Date) => {
		editingEvent = null;
		selectedDate = date;
		isModalOpen = true;
	};

	const openEditModal = (event: any) => {
		editingEvent = event;
		isModalOpen = true;
	};

	const handleSave = async (title: string) => {
		const fd = new FormData();
		fd.append('title', title);

		if (editingEvent) {
			fd.append('id', editingEvent.id);
			await runAction('update', fd);
		} else if (selectedDate) {
			fd.append('date', selectedDate.toISOString());
			await runAction('add', fd);
		}
		isModalOpen = false;
	};

	const deleteEvent = async (id: string) => {
		const fd = new FormData();
		fd.append('id', id);
		await runAction('delete', fd);
	};

	const moveEvent = async (id: string, newDate: Date) => {
		const fd = new FormData();
		fd.append('id', id);
		fd.append('date', newDate.toISOString());
		await runAction('updateDate', fd);
	};
</script>

<div class="min-h-screen bg-gray-100 p-4 md:p-8 text-gray-800">
	<div class="mx-auto max-w-7xl overflow-hidden rounded-xl border border-gray-200 bg-white shadow-2xl">
		<CalendarHeader 
			{currentDate} 
			onPrev={() => (currentDate = subMonths(currentDate, 1))} 
			onNext={() => (currentDate = addMonths(currentDate, 1))} 
			setView={(v: string) => (viewMode = v)} 
		/>

		{#if viewMode === 'month'}
			<MonthView 
				{currentDate} 
				events={data.events} 
				onOpenAdd={openAddModal} 
				onOpenEdit={openEditModal}
				onDeleteEvent={deleteEvent}
				onMoveEvent={moveEvent}
			/>
		{:else}
			<div class="p-20 text-center text-gray-500">
				<p class="text-xl font-semibold">Wochenansicht</p>
				<p>Platzhalter für den Vergleich der Ansichts-Modi.</p>
			</div>
		{/if}
	</div>

	<EventModal 
		isOpen={isModalOpen} 
		onClose={() => (isModalOpen = false)} 
		onSave={handleSave}
		initialTitle={editingEvent?.title}
	/>
</div>