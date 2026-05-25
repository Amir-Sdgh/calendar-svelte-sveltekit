import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite'; // Neu

export default defineConfig({
	plugins: [sveltekit(), tailwindcss()] // tailwindcss hinzufügen
});