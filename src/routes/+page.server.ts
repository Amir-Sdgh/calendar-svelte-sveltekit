import { prisma } from '$lib/server/db';
import type { PageServerLoad, Actions } from './$types';

// Diese Funktion läuft NUR auf dem Server und holt die Daten
export const load: PageServerLoad = async () => {
    const events = await prisma.event.findMany();
    // SvelteKit schickt diese Daten automatisch an das "data"-Prop in +page.svelte
    return { events };
};

// Diese Aktionen verarbeiten die Änderungen (Add, Update, Delete)
export const actions: Actions = {
    add: async ({ request }) => {
        const data = await request.formData();
        const title = data.get('title') as string;
        const date = new Date(data.get('date') as string);
        
        await prisma.event.create({
            data: { title, date }
        });
    },
    update: async ({ request }) => {
        const data = await request.formData();
        await prisma.event.update({
            where: { id: data.get('id') as string },
            data: { title: data.get('title') as string }
        });
    },
    delete: async ({ request }) => {
        const data = await request.formData();
        await prisma.event.delete({
            where: { id: data.get('id') as string }
        });
    },
    updateDate: async ({ request }) => {
        const data = await request.formData();
        await prisma.event.update({
            where: { id: data.get('id') as string },
            data: { date: new Date(data.get('date') as string) }
        });
    }
};