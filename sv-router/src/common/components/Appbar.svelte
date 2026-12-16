<script lang="ts">
import Chessica from '@/assets/Chessica.svelte';
import LightSwitch from '@/common/components/LightSwitch.svelte';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { p } from '@/router';
</script>

<header class="mb-2 hidden h-[77px] content-center md:block">
	<nav class="grid grid-cols-[auto_1fr_auto] *:flex *:items-center">
		<div>
			<a href={p('/')} class="flex flex-row items-center" data-preload>
				<Chessica size={36} color="currentColor" />
				<span class="typo-title-3 inline">AskChessica</span>
			</a>
		</div>
		<div></div>
		<div class="gap-2">
			<Button href={p('/about')} variant="ghost" class="hover:underline">About</Button>
			<Button href={p('/settings')} variant="ghost" class="hover:underline">Settings</Button>
			<Separator orientation="vertical" class="h-8" />
			<LightSwitch />
		</div>
	</nav>
</header>
