<script lang="ts">
import Spinner from '@/common/components/Spinner.svelte';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import TablerSearch from '~icons/tabler/search';

type Props = {
	query: string;
	onSubmit: () => void;
	loading: boolean;
	class?: string;
};

let { query = $bindable(), onSubmit, loading, class: className = '' }: Props = $props();

function handleSubmit(event: SubmitEvent) {
	event.preventDefault();
	onSubmit();
}
</script>

<search class={`${className}`}>
	<form onsubmit={handleSubmit} class="space-y-1">
		<div class="flex w-full">
			<Input
				id="search"
				class="typo-body flex-1 px-6 break-normal disabled:cursor-progress"
				type="search"
				disabled={loading}
				bind:value={query}
			/>
			<Button
				type="submit"
				disabled={loading || !query.trim()}
				class="inline-flex w-48 items-center gap-2"
			>
				{#if loading}
					<Spinner />
				{:else}
					<TablerSearch class="size-4" />
				{/if}
				<span class="typo-callout">{loading ? 'Searching...' : 'Search'}</span>
			</Button>
		</div>
	</form>
</search>
