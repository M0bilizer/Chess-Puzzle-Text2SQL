<script lang="ts">
	import Spinner from '@/common/components/Spinner.svelte';
	import { Field, Form, type SubmitHandler, createForm } from '@formisch/svelte';
	import * as v from 'valibot';
	import TablerSearch from '~icons/tabler/search';

	const SearchSchema = v.object({
		query: v.pipe(v.string(), v.nonEmpty('Please enter a search query.'))
	});

	type Props = {
		onSubmit: (query: string) => void;
		loading: boolean;
		class?: string;
	};

	let { onSubmit, loading = $bindable(), class: className = '' }: Props = $props();

	const searchForm = createForm({
		schema: SearchSchema,
		initialInput: { query: '' }
	});

	const handleSubmit: SubmitHandler<typeof SearchSchema> = (output) => {
		onSubmit(output.query);
	};
</script>

<search class={`${className}`}>
	<Form of={searchForm} onsubmit={handleSubmit} class="space-y-1">
		<Field of={searchForm} path={['query']}>
			{#snippet children(field)}
				<div class="field-group flex w-full">
					<input
						id="search"
						class="input flex-1 px-6 text-xl break-normal disabled:cursor-progress"
						type="search"
						disabled={loading}
						{...field.props}
						value={field.input}
						aria-invalid={!!field.errors}
					/>
					<button
						type="submit"
						disabled={loading || searchForm.isSubmitting}
						class="btn inline-flex w-48 items-center gap-2 preset-filled px-4 py-2"
					>
						{#if loading}
							<Spinner />
						{:else}
							<TablerSearch class="size-4" />
						{/if}
						<span class="text-xl">{loading ? 'Searching...' : 'Search'}</span>
					</button>
				</div>
				{#if field.errors}
					<p class="px-6 text-sm text-error-500">{field.errors[0]}</p>
				{/if}
			{/snippet}
		</Field>
	</Form>
</search>
