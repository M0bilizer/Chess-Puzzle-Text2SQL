<script lang="ts">
import Clipboard from '@/common/components/Clipboard.svelte';
import { Button } from '@/components/ui/button';
import TablerCheck from '~icons/tabler/check';
import TablerClipboard from '~icons/tabler/clipboard';

type Props = {
	fen: string;
	class?: string;
};
let { fen, class: className }: Props = $props();
</script>

<Clipboard value={fen}>
	{#snippet children({ copied, copy })}
		<Button onclick={copy} variant="outline" class={`gap-2 active:scale-95 ${className}`}>
			{#if copied}
				<TablerCheck />
				Fen copied!
			{:else}
				<TablerClipboard />
				Copy FEN
			{/if}
		</Button>
	{/snippet}
</Clipboard>
