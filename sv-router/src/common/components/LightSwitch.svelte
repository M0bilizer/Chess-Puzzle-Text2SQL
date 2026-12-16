<script lang="ts">
import { Switch } from '@/components/ui/switch';
import { theme } from '@/features/settings/theme.svelte';
</script>

<Switch
	checked={theme.isDarkMode}
	onCheckedChange={() => theme.toggleMode()}
	class="cursor-pointer"
	aria-label="Toggle dark mode"
/>
