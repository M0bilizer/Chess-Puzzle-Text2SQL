<script lang="ts">
import ErrorAlert from '@/common/components/error-alert.svelte';
import SimplePage from '@/common/components/simple-page.svelte';
import SearchBanner from '@/features/puzzle/components/search-banner.svelte';
import SearchForm from '@/features/puzzle/components/search-form.svelte';
import { navigate } from '@/router';
import { useQueryClient } from '@tanstack/svelte-query';

import { searchCache } from './cache';
import ContinueLink from './components/continue-link.svelte';
import SearchTagline from './components/search-tagline.svelte';
import { collections } from './core/collections.svelte';
import { currentCollection } from './core/current-collection-store.svelte';
import { searchPuzzlesOptions } from './use-search-puzzles';

const queryClient = useQueryClient();

let loading = $state(false);
let error: string | null = $state(null);

async function handleSearch(search: string): Promise<void> {
	error = null;
	loading = true;
	try {
		const data = await queryClient.fetchQuery(searchPuzzlesOptions({ search }));
		if (data.length === 0) {
			error = 'No results found.';
			await searchCache.del?.(search);
			return;
		}
		currentCollection.init(search, data);
		navigate('/puzzle/:id', {
			params: {
				id: data[0].puzzleId
			}
		});
	} catch (e) {
		error = e instanceof Error ? e.message : String(e);
		await searchCache.del?.(search);
	} finally {
		loading = false;
	}
}

function dismissError() {
	error = null;
}
</script>

<SimplePage class="px-4">
	<section class="mx-auto pt-32 md:w-[900px]">
		<SearchBanner class="py-2" />
		<SearchForm onSubmit={handleSearch} {loading} />
		<div class="flex flex-wrap gap-8 px-6 py-2">
			{#each Object.values(collections.all) as playlist (playlist.name)}
				<ContinueLink {playlist} />
			{/each}
		</div>
		{#if error}
			<ErrorAlert {error} title="Search Failed" onDismiss={dismissError} class="py-2" />
		{/if}
		<SearchTagline class="py-16" />
	</section>
</SimplePage>
