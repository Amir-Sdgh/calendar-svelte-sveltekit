import { prisma } from '$lib/server/db';
import type { PageServerLoad, Actions } from './$types';

export const load: PageServerLoad = async () => {
    const events = await prisma.event.findMany();
    return { events };
};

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