<script lang="ts">
import { Badge } from '@/components/ui/badge';
type Props = {
	openings: string | null;
};
let { openings }: Props = $props();

const badges = $derived(openings?.split(' ').map((it) => it.replace(/_/g, ' ')));
</script>

<dd class="space-x-2">
	{#each badges as badge, i (badge + i)}
		<Badge class="lowercase first-letter:uppercase">
			{badge}
		</Badge>
	{/each}
</dd>
