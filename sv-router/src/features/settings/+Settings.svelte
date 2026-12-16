<script lang="ts">
import ContentPage from '@/common/components/ContentPage.svelte';
import { Separator } from '@/components/ui/separator';
import { valibot } from 'sveltekit-superforms/adapters/valibot';
import { numberProxy, superForm } from 'sveltekit-superforms/client';
import * as v from 'valibot';

import RadioGroupField from './components/RadioGroupField.svelte';
import SwitchField from './components/SwitchField.svelte';
import { preferencesState } from './preferences-state';
import { DARK_THEMES, LIGHT_THEMES, theme } from './theme.svelte';

const preferences = preferencesState.current;

const preferencesSchema = v.object({
	flipOrientation: v.boolean(),
	enableSound: v.boolean(),
	computerMoveDelay: v.number(),
	interruptAnimation: v.boolean(),
	animationSpeed: v.number()
});

const { form } = superForm(
	{
		flipOrientation: preferences.flipOrientation,
		enableSound: !preferences.muted,
		computerMoveDelay: preferences.computerMoveDelay,
		interruptAnimation: !preferences.waitForAnimation,
		animationSpeed: preferences.animationSpeed
	},
	{
		SPA: true,
		validators: valibot(preferencesSchema)
	}
);

const computerMoveDelay = numberProxy(form, 'computerMoveDelay');
const animationSpeed = numberProxy(form, 'animationSpeed');

$effect(() => {
	preferences.flipOrientation = $form.flipOrientation;
	preferences.muted = !$form.enableSound;
	preferences.computerMoveDelay = $form.computerMoveDelay;
	preferences.waitForAnimation = !$form.interruptAnimation;
	preferences.animationSpeed = $form.animationSpeed;
});
</script>

<ContentPage class="space-y-6">
	<header class="space-y-4">
		<h1 class="typo-large-title text-left">Settings</h1>
		<p class="typo-body">Adjust your preferences</p>
	</header>
	<Separator />
	<fieldset class="space-y-12 p-4">
		<RadioGroupField
			title="Mode"
			helptext="Follow system uses your OS appearance setting."
			name="mode"
			bind:value={theme.mode}
			options={[
				{ value: 'light', label: 'Light' },
				{ value: 'dark', label: 'Dark' },
				{ value: 'system', label: 'System' }
			]}
			defaultValue="system"
		/>
		<RadioGroupField
			title="Light Theme"
			helptext="Palette used in light mode."
			name="lightTheme"
			bind:value={theme.lightTheme}
			options={LIGHT_THEMES.map((t) => ({ value: t.id, label: t.label }))}
			defaultValue="pine-light"
		/>
		<RadioGroupField
			title="Dark Theme"
			helptext="Palette used in dark mode."
			name="darkTheme"
			bind:value={theme.darkTheme}
			options={DARK_THEMES.map((t) => ({ value: t.id, label: t.label }))}
			defaultValue="pine-dark"
		/>
		<SwitchField
			title="Flip Orientation"
			helptext="Switches the board to show the view from the opposite color's side."
			name="flipOrientation"
			bind:value={$form.flipOrientation}
			defaultValue={false}
		/>
		<SwitchField
			title="Enable Sound"
			helptext="Plays sound effects for piece movement and captures."
			name="enableSound"
			bind:value={$form.enableSound}
			defaultValue={true}
		/>
		<RadioGroupField
			title="Next Move Delay"
			helptext="Pause before the next move appears. Recommended: 64ms or higher."
			name="computerMoveDelay"
			bind:value={$computerMoveDelay}
			options={[
				{ value: '0', label: 'Immediate' },
				{ value: '64', label: '64ms' },
				{ value: '128', label: '128ms' },
				{ value: '512', label: '512ms' }
			]}
			defaultValue="64"
		/>
		<SwitchField
			title="Skip On-Going Animations On New Moves"
			helptext="When you make a move during an ongoing animation, the current animation cancels and your new move plays instantly."
			name="interruptAnimation"
			bind:value={$form.interruptAnimation}
			defaultValue={false}
		/>
		<RadioGroupField
			title="Animation Speed"
			helptext="How fast pieces move on the board."
			name="animationSpeed"
			bind:value={$animationSpeed}
			options={[
				{ value: '0', label: 'Instant' },
				{ value: '100', label: 'Quick' },
				{ value: '200', label: 'Medium' },
				{ value: '400', label: 'Slow' }
			]}
			defaultValue="200"
		/>
	</fieldset>
</ContentPage>
