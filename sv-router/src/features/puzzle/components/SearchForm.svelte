<script lang="ts">
import Spinner from '@/common/components/Spinner.svelte';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { createForm, Field, Form, type SubmitHandler } from '@formisch/svelte';
import * as v from 'valibot';
import TablerSearch from '~icons/tabler/search';

const SearchSchema = v.object({
	search: v.pipe(v.string(), v.minLength(1, 'Please enter a search query.'))
});

type Props = {
	onSubmit: (search: string) => void;
	loading: boolean;
	class?: string;
};

let { onSubmit, loading, class: className = '' }: Props = $props();

const searchForm = createForm({
	schema: SearchSchema,
	initialInput: { search: '' }
});

const handleSubmit: SubmitHandler<typeof SearchSchema> = (output) => {
	onSubmit(output.search);
};
</script>

<search class={className}>
	<Form of={searchForm} onsubmit={handleSubmit} class="space-y-1">
		<Field of={searchForm} path={['search']}>
			{#snippet children(field)}
				<div class="flex w-full gap-2">
					<div class="flex-1">
						<Input
							id="search"
							class="typo-body w-full px-6 break-normal disabled:cursor-progress"
							type="search"
							disabled={loading || searchForm.isSubmitting}
							{...field.props}
							value={field.input ?? ''}
							aria-invalid={!!field.errors}
						/>
						{#if field.errors}
							<p class="typo-footnote mt-1 text-destructive">{field.errors[0]}</p>
						{/if}
					</div>
					<Button
						type="submit"
						disabled={loading || searchForm.isSubmitting || !field.input?.trim()}
						class="inline-flex w-48 items-center gap-2"
					>
						{#if loading || searchForm.isSubmitting}
							<Spinner />
						{:else}
							<TablerSearch class="size-4" />
						{/if}
						<span class="typo-callout">{
							loading || searchForm.isSubmitting ? 'Searching...' : 'Search'
						}</span>
					</Button>
				</div>
			{/snippet}
		</Field>
	</Form>
</search>
