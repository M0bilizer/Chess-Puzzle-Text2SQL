// Minimal shim for SvelteKit's $app/state (this app uses sv-router, not SvelteKit).
import { readable } from 'svelte/store';

export const page = readable({
	url: new URL(window.location.href),
	params: {},
	route: { id: null },
	status: 200,
	data: {},
	error: null
});

export const navigating = readable(null);

export const updated = { current: false, check: async () => false };
