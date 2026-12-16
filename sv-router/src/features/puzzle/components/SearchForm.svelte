<script lang="ts">
import Spinner from '@/common/components/Spinner.svelte';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { valibot } from 'sveltekit-superforms/adapters/valibot';
import { superForm } from 'sveltekit-superforms/client';
import TablerSearch from '~icons/tabler/search';

import { searchQuery } from '../puzzle.schema';

type Props = {
	onSubmit: (search: string) => void;
	loading: boolean;
	class?: string;
};

let { onSubmit, loading, class: className = '' }: Props = $props();

const { form, enhance, errors, submitting } = superForm(
	{ search: '' },
	{
		SPA: true,
		validators: valibot(searchQuery),
		onSubmit: ({ formData }) => onSubmit(String(formData.get('search') ?? ''))
	}
);
</script>

<search class={className}>
	<form method="POST" use:enhance class="space-y-1">
		<div class="flex w-full gap-2">
			<div class="flex-1">
				<Input
					id="search"
					name="search"
					class="typo-body w-full px-6 break-normal disabled:cursor-progress"
					type="search"
					disabled={loading || $submitting}
					bind:value={$form.search}
				/>
				{#if $errors.search}
					<p class="typo-footnote mt-1 text-destructive">{$errors.search}</p>
				{/if}
			</div>
			<Button
				type="submit"
				disabled={loading || $submitting || !($form.search ?? '').trim()}
				class="inline-flex w-48 items-center gap-2"
			>
				{#if loading || $submitting}
					<Spinner />
				{:else}
					<TablerSearch class="size-4" />
				{/if}
				<span class="typo-callout">{loading || $submitting ? 'Searching...' : 'Search'}</span>
			</Button>
		</div>
	</form>
</search>
