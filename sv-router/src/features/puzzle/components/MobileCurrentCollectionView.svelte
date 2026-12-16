<script lang="ts">
import Link from '@/common/components/Link.svelte';
import TooltipButton from '@/common/components/TooltipButton.svelte';
import { ordinalSuffix } from '@/common/utils';
import * as Accordion from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { p } from '@/router';
import SvelteVirtualList from '@humanspeak/svelte-virtual-list';
import { Chessground } from 'svelte5-chessground';
import ArrowBarDown from '~icons/tabler/arrow-bar-down';
import ArrowBarToUp from '~icons/tabler/arrow-bar-to-up';
import TablerCheck from '~icons/tabler/check';
import ChevronLeft from '~icons/tabler/chevron-left';
import ChevronRight from '~icons/tabler/chevron-right';
import TablerPlay from '~icons/tabler/play';

import { currentCollection } from '../store/current-collection.svelte';

type Props = {
	currentId: string;
	open: boolean;
	class?: string;
};

let { class: className, open = $bindable(), currentId }: Props = $props();

let value = $state(open ? ['1'] : []);

let listRef: SvelteVirtualList | undefined = $state();
let solved = $derived(currentCollection.puzzles.filter((p) => p.result).length);
let index = $derived(currentCollection.puzzles.findIndex((p) => p.puzzleId === currentId));

export async function scrollToCurrent() {
	// put an wait so onMount can work properly
	await new Promise((resolve) => setTimeout(resolve, 1));
	if (index === -1) return;
	listRef?.scroll({ index, smoothScroll: true, align: 'center' });
}

let prev = $derived(currentCollection.prev(currentId)?.puzzleId);
let next = $derived(currentCollection.next(currentId)?.puzzleId);
</script>

<section class={className}>
	<Accordion.Root
		type="multiple"
		bind:value
		onValueChange={(v) => (open = v.length > 0)}
		class="rounded-t-2xl bg-card"
	>
		<Accordion.Item value="1" class="gap-0">
			<header class="flex items-center justify-between p-2">
				<div>
					<p class="typo-footnote text-muted-foreground">
						Playing the {index + 1}<sup>{ordinalSuffix(index + 1)}</sup> puzzle of this collection:
					</p>
					<h2 class="typo-title-3 inline">{currentCollection.name}</h2>
				</div>
				<div class="flex flex-row items-center gap-2">
					<TooltipButton message={prev ? 'Previous puzzle' : 'No previous puzzle'}>
						{#snippet button()}
							<Link
								href={prev ? p('/puzzle/:id', { params: { id: prev } }) : undefined}
								class="inline-flex size-12 items-center justify-center rounded-md transition-colors hover:bg-muted"
							>
								<ChevronLeft />
							</Link>
						{/snippet}
					</TooltipButton>
					<TooltipButton message={next ? 'Next puzzle' : 'No next puzzle'}>
						{#snippet button()}
							<Link
								href={next ? p('/puzzle/:id', { params: { id: next } }) : undefined}
								data-scroll-to-top="false"
								class="inline-flex size-12 items-center justify-center rounded-md transition-colors hover:bg-muted"
							>
								<ChevronRight />
							</Link>
						{/snippet}
					</TooltipButton>

					<Accordion.Trigger
						class="group inline-flex size-12 items-center justify-center rounded-md transition-colors hover:bg-muted"
						aria-label="Toggle puzzle list"
					>
						<ArrowBarToUp class="hidden size-6 group-data-[state=open]:block" />
						<ArrowBarDown class="block size-6 group-data-[state=open]:hidden" />
					</Accordion.Trigger>
				</div>
			</header>
			<Accordion.Content class="px-1 py-0">
				<SvelteVirtualList
					bind:this={listRef as SvelteVirtualList}
					orientation="horizontal"
					items={currentCollection.puzzles}
					containerClass="relative overflow-hidden w-full h-[275px] bg-background"
				>
					{#snippet renderItem(puzzle, index)}
						{@const result = puzzle.result}
						{@const isCurrent = puzzle.puzzleId == currentId}
						<a
							href={p('/puzzle/:id', { params: { id: puzzle.puzzleId } })}
							data-scroll-to-top="false"
							class={[
								'flex flex-col gap-2 cursor-pointer items-center py-2 px-1 m-2 group rounded-lg hover:bg-primary/10',
								{ 'border border-border': result === false && !isCurrent },
								{ 'bg-success/20': result === true && !isCurrent },
								{ 'bg-primary/20': isCurrent }
							]}
						>
							<div
								class="thumbnail mr-1 overflow-hidden rounded-sm"
								class:brightness-75={result === true && !isCurrent}
								class:group-hover:brightness-100={true}
							>
								<Chessground fen={puzzle.fen} orientation={puzzle.orientation} viewOnly={true} />
							</div>

							<div class="flex flex-row items-center gap-2">
								<span
									class="typo-body"
									class:line-through={result === true}
									class:text-success={result === true && !isCurrent}
									class:group-hover:text-primary={true}
								>&nbsp;{Number(index) + 1}.&nbsp;</span>
								{#if isCurrent}
									<TablerPlay class="text-primary" />
								{:else if result === true}
									<TablerCheck class="text-success group-hover:text-primary" />
								{/if}
							</div>
						</a>
					{/snippet}
				</SvelteVirtualList>
			</Accordion.Content>
		</Accordion.Item>
	</Accordion.Root>
	<div class="grid grid-cols-[auto_1fr] items-center gap-4 rounded-b-none bg-card px-1 py-2 md:rounded-b-lg">
		<div class="typo-caption-2">{solved}/{currentCollection.totalPuzzles} Completed</div>
		<Progress value={solved} max={currentCollection.totalPuzzles} />
	</div>
</section>

<style>
/* hide the coordinates */
.thumbnail :global(.ranks),
.thumbnail :global(.files) {
	visibility: hidden;
}
</style>
