<script lang="ts">
import * as Accordion from '@/components/ui/accordion';
import TablerTextCaption from '~icons/tabler/text-caption';

import type { Puzzle } from '../core/types';
import CopyFenButton from './copy-fen-button.svelte';
import OpenInLichess from './open-in-lichess.svelte';
import OpeningBadges from './opening-badges.svelte';
import ShareButton from './share-button.svelte';
import ThemesBadges from './themes-badges.svelte';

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
			class="flex items-center justify-between rounded-lg bg-card px-2 py-1 hover:bg-card-hover"
		>
			<div class="flex items-center gap-1">
				<TablerTextCaption />
				<span class="typo-title-3">Puzzle Information</span>
			</div></Accordion.Trigger>
		<Accordion.Content class="mt-2 mb-2 gap-4 divide-y divide-border rounded-lg bg-card p-2">
			<section class="space-x-2">
				<small class="typo-footnote text-muted-foreground">
					Rating: {puzzle.rating}
				</small>
				<small class="typo-footnote text-muted-foreground">
					Played {puzzle.nbPlays} times
				</small>
			</section>
			<dl class="flex flex-col gap-1 p-2">
				<dt class="typo-headline">Openings</dt>
				<OpeningBadges openings={puzzle.openingTags} />
			</dl>
			<dl class="flex flex-col gap-1 p-2">
				<dt class="typo-headline">Themes</dt>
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
