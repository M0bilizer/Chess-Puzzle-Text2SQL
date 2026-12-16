<script lang="ts">
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { fade } from 'svelte/transition';
import TablerAlertTriangleFilled from 'virtual:icons/tabler/alert-triangle-filled';

type Props = {
	error?: string | null;
	title?: string;
	dismissible?: boolean;
	onDismiss?: () => void;
	class?: string;
};

let {
	error = null,
	title = 'Error',
	dismissible = true,
	onDismiss,
	class: className = ''
}: Props = $props();

function dismiss() {
	if (onDismiss) {
		onDismiss();
	}
}
</script>

{#if error}
	<Card
		class={`grid grid-cols-[auto_1fr_auto] items-center gap-4 border border-destructive p-4 ${className}`}
		role="alert"
	>
		<TablerAlertTriangleFilled class="text-destructive" />
		<div class="flex flex-col gap-1">
			<strong>{title}</strong>
			<em class="opacity-60">{error}</em>
		</div>
		{#if dismissible}
			<Button onclick={dismiss} variant="destructive">Dismiss</Button>
		{/if}
	</Card>
{/if}
