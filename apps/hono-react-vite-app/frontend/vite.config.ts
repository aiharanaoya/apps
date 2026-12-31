import tailwindcss from '@tailwindcss/vite';
import { TanStackRouterVite } from '@tanstack/router-plugin/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
	test: { environment: 'happy-dom' },
	plugins: [
		TanStackRouterVite({ target: 'react', autoCodeSplitting: true }),
		react({ jsxRuntime: 'automatic' }),
		tailwindcss(),
	],
	resolve: {
		tsconfigPaths: true,
	},
});
