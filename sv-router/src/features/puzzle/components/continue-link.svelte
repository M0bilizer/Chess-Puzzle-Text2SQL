<script lang="ts">
import { navigate } from '@/router';
import ArrowRightIcon from '~icons/tabler/arrow-right';

import Link from '@/common/components/link.svelte';
import { collections } from '../core/collections.svelte';
import type { Collection } from '../core/current-collection-store.svelte';

type Props = {
	class?: string;
	playlist: Collection;
};

const { class: className, playlist = $bindable() }: Props = $props();

const name = $derived(playlist.name);
const id = $derived(
	(playlist.puzzles.find((it) => it.result === undefined) ?? playlist.puzzles[0])
		?.puzzleId ?? '',
);
const current = $derived(playlist.puzzles.filter((it) => it.result !== undefined).length);
const total = $derived(playlist.puzzles.length);

const onClick = (playlist: Collection) => {
	collections.setActive(playlist.name);
	navigate('/puzzle/:id', { params: { id: id } });
};
</script>

<Link
	href={"/puzzle/" + id}
	onclick={() => onClick(playlist)}
	class="{className} h-auto p-0 opacity-50 hover:opacity-100"
>
	Continue '{name}' — {current} / {total}
	<ArrowRightIcon class="inline" />
</Link>
