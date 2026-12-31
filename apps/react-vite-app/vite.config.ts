/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite';
import tanstackRouter from '@tanstack/router-plugin/vite';
import react from '@vitejs/plugin-react-swc';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		tanstackRouter({ target: 'react', autoCodeSplitting: true }),
		tailwindcss(),
		react(),
	],
	resolve: { tsconfigPaths: true },
	test: {
		environment: 'happy-dom',
		setupFiles: './src/testing/setupTestingLibrary.ts',
	},
});
