<script lang="ts">
import { Button } from '@/components/ui/button';
import * as Tooltip from '@/components/ui/tooltip';
import ArrowBackUpIcon from '~icons/tabler/arrow-back-up';

type Props = {
	onclick: () => void;
	disabled: boolean;
};
let { onclick, disabled }: Props = $props();
</script>

{#if !disabled}
	<Tooltip.Root>
		<Tooltip.Trigger>
			<Button variant="ghost" size="icon" class="size-8" type="button" {onclick}>
				<ArrowBackUpIcon />
			</Button>
		</Tooltip.Trigger>
		<Tooltip.Content
			arrowClasses="hidden"
			class="rounded-md border bg-popover p-2 text-popover-foreground shadow-md"
		>
			<span>Reset to default</span>
		</Tooltip.Content>
	</Tooltip.Root>
{/if}
