import About from '@/features/about/+about.svelte';

import AboutLayout from './about-layout.svelte';

export const aboutRoutes = {
	'/about': {
		'/': About,
		layout: AboutLayout
	}
};
