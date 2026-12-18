<script lang="ts">
import { Switch } from '@/components/ui/switch';

import DefaultButton from './default-button.svelte';

type Props = {
	title: string;
	helptext: string;
	name: string;
	value: boolean;
	defaultValue: boolean;
};
let { title, helptext, name, value = $bindable(), defaultValue }: Props = $props();
</script>

<div class="grid w-full grid-cols-1 gap-4 md:grid-cols-[1fr_auto]">
	<!-- Left column -->
	<div class="flex flex-col gap-1">
		<div class="flex items-center">
			<label for={name} class="typo-headline">{title}</label>
			<DefaultButton onclick={() => (value = defaultValue)} disabled={value === defaultValue} />
		</div>
		<p class="typo-body">{helptext}</p>
	</div>

	<!-- Right column -->
	<Switch
		id={name}
		checked={value}
		onCheckedChange={(v) => (value = v)}
		class="cursor-pointer"
	/>
</div>
