<script lang="ts">
import ContentPage from '@/common/components/content-page.svelte';
import { Separator } from '@/components/ui/separator';
import { createForm, getInput, setInput } from '@formisch/svelte';
import * as v from 'valibot';

import RadioGroupField from './components/radio-group-field.svelte';
import SwitchField from './components/switch-field.svelte';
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

const settingsForm = createForm({
	schema: preferencesSchema,
	initialInput: {
		flipOrientation: preferences.flipOrientation,
		enableSound: !preferences.muted,
		computerMoveDelay: preferences.computerMoveDelay,
		interruptAnimation: !preferences.waitForAnimation,
		animationSpeed: preferences.animationSpeed
	}
});

$effect(() => {
	preferences.flipOrientation = getInput(settingsForm, { path: ['flipOrientation'] as const })
		?? false;
	preferences.muted = !(getInput(settingsForm, { path: ['enableSound'] as const }) ?? true);
	preferences.computerMoveDelay = getInput(settingsForm, { path: ['computerMoveDelay'] as const })
		?? 0;
	preferences.waitForAnimation =
		!(getInput(settingsForm, { path: ['interruptAnimation'] as const }) ?? false);
	preferences.animationSpeed = getInput(settingsForm, { path: ['animationSpeed'] as const }) ?? 200;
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
			bind:value={() => getInput(settingsForm, { path: ['flipOrientation'] as const }) ?? false,
			(v) => setInput(settingsForm, { path: ['flipOrientation'] as const, input: v })}
			defaultValue={false}
		/>
		<SwitchField
			title="Enable Sound"
			helptext="Plays sound effects for piece movement and captures."
			name="enableSound"
			bind:value={() => getInput(settingsForm, { path: ['enableSound'] as const }) ?? true,
			(v) => setInput(settingsForm, { path: ['enableSound'] as const, input: v })}
			defaultValue={true}
		/>
		<RadioGroupField
			title="Next Move Delay"
			helptext="Pause before the next move appears. Recommended: 64ms or higher."
			name="computerMoveDelay"
			bind:value={() => String(getInput(settingsForm, { path: ['computerMoveDelay'] as const }) ?? 0),
			(v) => setInput(settingsForm, { path: ['computerMoveDelay'] as const, input: Number(v) })}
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
			bind:value={() => getInput(settingsForm, { path: ['interruptAnimation'] as const }) ?? false,
			(v) => setInput(settingsForm, { path: ['interruptAnimation'] as const, input: v })}
			defaultValue={false}
		/>
		<RadioGroupField
			title="Animation Speed"
			helptext="How fast pieces move on the board."
			name="animationSpeed"
			bind:value={() => String(getInput(settingsForm, { path: ['animationSpeed'] as const }) ?? 200),
			(v) => setInput(settingsForm, { path: ['animationSpeed'] as const, input: Number(v) })}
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
