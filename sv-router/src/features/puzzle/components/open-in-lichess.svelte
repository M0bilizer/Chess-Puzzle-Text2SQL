<script lang="ts">
import Link from '@/common/components/link.svelte';
import { buttonVariants } from '@/components/ui/button';
import TablerExternalLink from '~icons/tabler/external-link';

type Props = {
	gameUrl: string;
	class?: string;
};
const { gameUrl, class: className }: Props = $props();
</script>

<Link
	href={gameUrl}
	target="_blank"
	class={buttonVariants({ variant: 'subtle', class: `gap-2 ${className}` })}
>
	Open in lichess
	<TablerExternalLink />
</Link>
