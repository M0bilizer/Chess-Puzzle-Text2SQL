<script lang="ts">
	import * as Tooltip from '@/components/ui/tooltip';
	import '@/router';
	import { theme } from '@/features/settings/theme.svelte';
	import { QueryClient, QueryClientProvider } from '@tanstack/svelte-query';
	import { Router } from 'sv-router';

	const queryClient = new QueryClient();

	// apply persisted mode/theme immediately to avoid a flash of wrong theme
	void theme;
</script>

<svelte:head>
	<title>Chess Puzzle Search</title>
</svelte:head>

<QueryClientProvider client={queryClient}>
	<Tooltip.Provider>
		<Router />
	</Tooltip.Provider>
</QueryClientProvider>
