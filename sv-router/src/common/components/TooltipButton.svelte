<script lang="ts">
import * as Tooltip from '@/components/ui/tooltip';
import type { Snippet } from 'svelte';

type Props = {
	button: Snippet;
	message: string;
};
const { button, message }: Props = $props();
</script>

<Tooltip.Root>
	<Tooltip.Trigger class="contents">{@render button()}</Tooltip.Trigger>
	<Tooltip.Content class="rounded-md border bg-popover p-2 text-popover-foreground shadow-md">
		{message}
	</Tooltip.Content>
</Tooltip.Root>
