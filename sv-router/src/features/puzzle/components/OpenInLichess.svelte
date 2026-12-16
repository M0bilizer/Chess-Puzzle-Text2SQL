<script lang="ts">
import { Button } from '@/components/ui/button';
import TablerExternalLink from '~icons/tabler/external-link';

type Props = {
	gameUrl: string;
	class?: string;
};
const { gameUrl, class: className }: Props = $props();
</script>

<Button
	href={gameUrl}
	target="_blank"
	variant="outline"
	class={`gap-2 hover:underline ${className}`}
>
	Open in lichess
	<TablerExternalLink />
</Button>
