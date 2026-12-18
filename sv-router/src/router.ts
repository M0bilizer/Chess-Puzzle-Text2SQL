import NotFound from '@/+not-found.svelte';
import { env } from '@/env';
import { puzzleRoutes } from '@/features/puzzle/routes';
import { createRouter } from 'sv-router';

import { aboutRoutes } from './features/about/route';
import { settingsRoutes } from './features/settings/route';

export const { p, navigate, route } = createRouter(
	{
		...puzzleRoutes,
		...aboutRoutes,
		...settingsRoutes,
		'*': NotFound
	},
	{
		base: env.VITE_BASE_PATH || ''
	}
);
