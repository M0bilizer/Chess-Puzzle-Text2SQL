<script lang="ts">
import Link from '@/common/components/Link.svelte';
import { buttonVariants } from '@/components/ui/button';
import * as Popover from '@/components/ui/popover';
import { Separator } from '@/components/ui/separator';
import { Switch } from '@/components/ui/switch';
import type { Preferences } from '@/features/settings/preferences-state';
import { p } from '@/router';
import TablerMenu2 from '~icons/tabler/menu-2';

type Props = {
	preferences: Preferences;
};
let { preferences = $bindable() }: Props = $props();
</script>

<Popover.Root>
	<Popover.Trigger
		class="inline-flex size-8 items-center justify-center rounded-md transition-all hover:brightness-90 data-[state=open]:bg-muted"
		aria-label="Quick settings"
	>
		<TablerMenu2 />
	</Popover.Trigger>
	<Popover.Content align="end" class="flex min-w-[310px] flex-col gap-4 p-4">
		<div class="flex items-center justify-between gap-4">
			<label class="typo-headline" for="qs-orientation">Switch orientation</label>
			<Switch
				id="qs-orientation"
				checked={preferences.flipOrientation}
				onCheckedChange={(v) => (preferences.flipOrientation = v)}
			/>
		</div>
		<div class="flex items-center justify-between gap-4">
			<label class="typo-headline" for="qs-sound">Enable sound</label>
			<Switch
				id="qs-sound"
				checked={!preferences.muted}
				onCheckedChange={(v) => (preferences.muted = !v)}
			/>
		</div>
		<Separator />
		<Link href={p('/settings')} class={buttonVariants({ variant: 'subtle', class: 'self-start' })}
		>Other settings</Link>
	</Popover.Content>
</Popover.Root>
