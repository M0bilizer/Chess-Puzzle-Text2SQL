<script lang="ts">
import * as Accordion from '@/components/ui/accordion';
import TablerChevronDown from '~icons/tabler/chevron-down';
import TablerChevronUp from '~icons/tabler/chevron-up';
import TablerTextCaption from '~icons/tabler/text-caption';

import type { Puzzle } from '../core/types';
import CopyFenButton from './CopyFenButton.svelte';
import OpeningBadges from './OpeningBadges.svelte';
import OpenInLichess from './OpenInLichess.svelte';
import ShareButton from './ShareButton.svelte';
import ThemesBadges from './ThemesBadges.svelte';

type Props = {
	open: boolean;
	puzzle: Puzzle;
	class?: string;
};
let { open = $bindable(), puzzle, class: className }: Props = $props();

let value = $state(open ? ['1'] : []);
</script>

<Accordion.Root
	type="multiple"
	class={className}
	bind:value
	onValueChange={(v) => (open = v.length > 0)}
>
	<Accordion.Item value="1" class="gap-1">
		<Accordion.Trigger
			class="flex items-center justify-between rounded-lg bg-card px-2 py-1 hover:bg-accent"
		>
			<div class="flex items-center gap-1">
				<TablerTextCaption />
				<span>Puzzle Information</span>
			</div>
			<span class="group">
				<TablerChevronUp class="hidden size-5 group-data-[state=open]:block" />
				<TablerChevronDown class="block size-5 group-data-[state=open]:hidden" />
			</span></Accordion.Trigger>
		<Accordion.Content class="mb-2 gap-4 divide-y divide-border rounded-lg bg-card p-2">
			<section class="space-x-2">
				<small class="opacity-50">
					Rating: {puzzle.rating}
				</small>
				<small class="opacity-50">
					Played {puzzle.nbPlays} times
				</small>
			</section>
			<dl class="flex flex-col gap-1 p-2">
				<dt class="font-semibold">Openings</dt>
				<OpeningBadges openings={puzzle.openingTags} />
			</dl>
			<dl class="flex flex-col gap-1 p-2">
				<dt class="font-semibold">Themes</dt>
				<ThemesBadges themes={puzzle.themes} />
			</dl>
			<nav class="flex items-center gap-4 p-2">
				<CopyFenButton
					fen={puzzle.fen}
					class="[&_span]:typo-caption-1 h-7 px-2.5 text-xs [&_svg]:size-3"
				/>
				<OpenInLichess
					gameUrl={puzzle.gameUrl}
					class="[&_span]:typo-caption-1 h-7 px-2.5 text-xs [&_svg]:size-3"
				/>
				<ShareButton class="[&_span]:typo-caption-1 h-7 px-2.5 text-xs [&_svg]:size-3" />
			</nav>
		</Accordion.Content>
	</Accordion.Item>
</Accordion.Root>
