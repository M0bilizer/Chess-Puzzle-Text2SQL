<script lang="ts">
import type { Preferences } from '@/features/settings/preferences-state';
import TablerChevronLeft from '~icons/tabler/chevron-left';
import TablerChevronLeftPipe from '~icons/tabler/chevron-left-pipe';
import TablerChevronRight from '~icons/tabler/chevron-right';
import TablerChevronRightPipe from '~icons/tabler/chevron-right-pipe';

import { Button } from '@/components/ui/button';

import QuickSettings from './quick-settings.svelte';

type Props = {
	onReset: () => void;
	onBack: () => void;
	onForward: () => void;
	onEnd: () => void;
	canGoBack: boolean;
	canGoForward: boolean;
	preferences: Preferences;
};
let {
	onReset,
	onBack,
	onForward,
	onEnd,
	canGoBack,
	canGoForward,
	preferences = $bindable()
}: Props = $props();
</script>

<section class="flex w-full items-center justify-around">
	<Button variant="subtle" size="icon" onclick={onReset} disabled={!canGoBack}>
		<TablerChevronLeftPipe />
	</Button>
	<Button
		variant="subtle"
		size="icon"
		onclick={onBack}
		disabled={!canGoBack}
	><TablerChevronLeft /></Button>
	<Button variant="subtle" size="icon" onclick={onForward} disabled={!canGoForward}>
		<TablerChevronRight />
	</Button>
	<Button variant="subtle" size="icon" onclick={onEnd} disabled={!canGoForward}>
		<TablerChevronRightPipe />
	</Button>
	<QuickSettings bind:preferences />
</section>
