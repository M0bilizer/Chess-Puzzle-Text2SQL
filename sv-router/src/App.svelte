<script lang="ts">
	import '@/router';
	import { QueryClient, QueryClientProvider } from '@tanstack/svelte-query';
	import { Router } from 'sv-router';

	const queryClient = new QueryClient();

	const mode = localStorage.getItem('mode');
	document.documentElement.setAttribute('data-mode', mode === 'dark' || !mode ? 'dark' : 'light');
</script>

<svelte:head>
	<title>Chess Puzzle Search</title>
</svelte:head>

<QueryClientProvider client={queryClient}>
	<Router />
</QueryClientProvider>
