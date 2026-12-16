<script lang="ts">
	import { onMount } from 'svelte';
	import { type Api, Chessground, type Key } from 'svelte5-chessground';
	import 'svelte5-chessground/style.css';

	import type { MoveInput } from '../core/puzzle-game';
	import type { BoardStore } from '../store/board-store.svelte';
	import PromotionDialog from './PromotionDialog.svelte';

	type Props = {
		board: BoardStore;
		orientation?: 'white' | 'black';
		interactive?: boolean;
		animationSpeed?: number;
		hintSquare?: string | null;
		/** Called when the user drops a piece. Return whether the move was accepted; the board reverts otherwise. */
		onMove?: (move: MoveInput) => boolean | Promise<boolean>;
	};

	let {
		board,
		orientation = 'white',
		interactive = true,
		animationSpeed = 200,
		hintSquare = null,
		onMove
	}: Props = $props();

	let cgApi: Api | undefined = $state();
	let containerElement = $state<HTMLElement | null>(null);

	// Promotion dialog state
	let showPromotion = $state(false);
	let promotionSquare = $state<string | null>(null);
	let resolvePromotion: ((piece: string | null) => void) | null = null;

	// core -> view: push the authoritative snapshot into chessground
	$effect(() => {
		const s = board.snapshot;
		if (!s || !cgApi) return;
		cgApi.set({
			fen: s.fen,
			orientation,
			turnColor: s.turnColor,
			check: s.check,
			movable: {
				color: s.turnColor,
				dests: s.dests as Map<Key, Key[]>
			},
			lastMove: s.lastMove as [Key, Key] | undefined,
			viewOnly: !interactive,
			animation: {
				enabled: true,
				duration: animationSpeed
			}
		});
	});

	// hint selection
	$effect(() => {
		if (!cgApi) return;
		cgApi.selectSquare(hintSquare ? (hintSquare as Key) : null);
	});

	// Re-apply the authoritative snapshot. Reverts the optimistic move when the move was rejected.
	function syncFromStore() {
		const s = board.snapshot;
		if (!s || !cgApi) return;
		cgApi.set({
			fen: s.fen,
			turnColor: s.turnColor,
			check: s.check,
			movable: {
				color: s.turnColor,
				dests: s.dests as Map<Key, Key[]>
			},
			lastMove: s.lastMove as [Key, Key] | undefined
		});
	}

	function waitForPromotion(): Promise<string | null> {
		return new Promise((resolve) => {
			resolvePromotion = resolve;
		});
	}

	function handlePromotionSelect(piece: string) {
		if (resolvePromotion) {
			resolvePromotion(piece);
			resolvePromotion = null;
		}
		showPromotion = false;
		promotionSquare = null;
	}

	function handlePromotionCancel() {
		if (resolvePromotion) {
			resolvePromotion(null);
			resolvePromotion = null;
		}
		showPromotion = false;
		promotionSquare = null;
		cgApi?.cancelMove();
		syncFromStore();
	}

	// view -> core: a user dropped a piece on a destination
	async function handleUserMove(orig: Key, dest: Key) {
		let promotion: string | undefined = undefined;
		if (board.isPromotion(orig, dest)) {
			promotionSquare = dest;
			showPromotion = true;
			const result = await waitForPromotion();
			if (result === null) return; // handlePromotionCancel already reverted
			promotion = result;
		}

		await onMove?.({ from: orig, to: dest, promotion });
		cgApi?.playPremove();
		syncFromStore();
	}

	onMount(() => {
		// these are settings that shouldn't be modified
		cgApi?.set({
			movable: {
				free: false,
				events: {
					after: handleUserMove
				}
			}
		});
	});

	// The one view service the page needs: a promise that resolves when no animation is running.
	export function waitForAnimations(): Promise<void> {
		return new Promise<void>((resolve) => {
			if (!containerElement) {
				resolve();
				return;
			}
			const hasAnimation = containerElement.querySelector('.anim');
			if (!hasAnimation) {
				resolve();
				return;
			}
			const observer = new MutationObserver(() => {
				const currentAnimations = containerElement?.querySelector('.anim');
				if (!currentAnimations) {
					observer.disconnect();
					resolve();
				}
			});
			observer.observe(containerElement, {
				childList: true,
				subtree: true,
				attributes: true,
				attributeFilter: ['class']
			});
		});
	}
</script>

<div id="board" bind:this={containerElement} class="relative">
	<Chessground bind:api={cgApi} />

	<PromotionDialog
		bind:isOpen={showPromotion}
		{orientation}
		square={promotionSquare || undefined}
		onSelect={handlePromotionSelect}
		onCancel={handlePromotionCancel}
	/>
</div>

<style>
	/* Make the coordinate bigger */
	#board :global(.ranks),
	#board :global(.files) {
		font-size: var(--headline-size);
		line-height: var(--headline-leading);
		font-weight: 600;
	}

	/* ranks is the vertical 1–8 coordinate. It should be on the right-hand side of the board */
	#board :global(.ranks) {
		top: auto;
		left: auto;
		bottom: 0;
		right: 0;
	}

	/* this targets the individual coordinate elements */
	#board :global(.ranks) :global(coord) {
		/* for some reason, there's a transform */
		transform: none;
	}

	/* files is the horizontal a–h coordinate. It should be at the bottom of the board */
	#board :global(.files) {
		left: auto;
		right: 0;
		top: auto;
		bottom: 0;
	}

	/* this targets the individual coordinate elements. By default, it's text-align centered */
	/* Text exceeds the element's bounds, so nudge it upward to prevent overflow. */
	#board :global(.files) :global(coord) {
		text-align: left;
		transform: translate(2px, -5px);
	}
</style>
