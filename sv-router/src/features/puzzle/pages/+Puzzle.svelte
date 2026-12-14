<script lang="ts">
	import SimplePage from '@/common/components/SimplePage.svelte';
	import { preferencesState } from '@/features/settings/preferences-state';
	import { navigate, route } from '@/router';
	import { resource, watch } from 'runed';
	import { Chessground } from 'svelte5-chessground';

	import { getPuzzle } from '../api/puzzle.api';
	import Chessboard from '../components/Chessboard.svelte';
	import CurrentCollectionView from '../components/CurrentCollectionView.svelte';
	import JumpRow from '../components/JumpRow.svelte';
	import MobileCurrentCollectionView from '../components/MobileCurrentCollectionView.svelte';
	import MobilePuzzleDescription from '../components/MobilePuzzleDescription.svelte';
	import MoveFeedback from '../components/MoveFeedback.svelte';
	import MoveTable from '../components/MoveTable.svelte';
	import PuzzleDescription from '../components/PuzzleDescription.svelte';
	import type { MoveInput } from '../core/puzzle-game';
	import { BoardStore } from '../store/board-store.svelte';
	import { currentCollection } from '../store/current-collection.svelte';
	import { GameStore } from '../store/game-store.svelte';
	import { playSound } from '../utils';

	let currentCollectionViewEl: CurrentCollectionView | undefined = $state();
	let mobileCollectionViewEl: MobileCurrentCollectionView | undefined = $state();
	let openDescription = $state(false);
	let openMobileCollectionView = $state(false);

	let chessboard = $state<Chessboard | null>(null);
	let game = $state<GameStore | null>(null);
	let board = $state<BoardStore | null>(null);
	let hintSquare = $state<string | null>(null);

	let { id } = $derived(route.getParams('/puzzle/:id'));
	const puzzleResource = resource(
		() => id,
		async (id) => {
			const result = await getPuzzle(id);
			return result.getOrThrow();
		}
	);

	let puzzle = $derived(puzzleResource.current);
	watch(
		() => puzzle,
		(newPuzzle) => {
			if (newPuzzle != null) {
				game = new GameStore(newPuzzle);
				board = new BoardStore(newPuzzle.fen);
				hintSquare = null;
				new Promise((resolve) => setTimeout(resolve, 100)).then(() => {
					if (game && board) startGame();
				});
			}
		}
	);

	watch(
		() => id,
		(prevId, newId) => {
			if (prevId !== newId) {
				mobileCollectionViewEl?.scrollToCurrent();
				currentCollectionViewEl?.scrollToCurrent();
			}
		}
	);

	let settings = preferencesState.current;
	let isComplete = $derived(game ? game.isComplete() : false);

	let orientation = $derived.by(() => {
		if (!game) return 'white' as const;
		const playerColor = game.getPlayerColor() === 'w' ? 'white' : 'black';
		const flip = preferencesState.current.flipOrientation;
		return flip ? (playerColor === 'white' ? 'black' : 'white') : playerColor;
	}) as 'white' | 'black';

	const interactive = $derived(game?.currentIndex === game?.latestIndex);
	const canGoBack = $derived((game?.currentIndex ?? 0) > 0);
	const canGoForward = $derived((game?.currentIndex ?? 0) < (game?.latestIndex ?? 0));

	function playSoundIf(isCapture: boolean) {
		if (!settings.muted) playSound(isCapture);
	}

	async function waitAnimations() {
		if (!settings.waitForAnimation || !chessboard) return;
		await chessboard.waitForAnimations();
		await new Promise((resolve) => setTimeout(resolve, 33));
	}

	async function onMove(move: MoveInput): Promise<boolean> {
		if (!game || !board) return false;
		const isCorrect = game.tryMove(move);

		if (!isCorrect) {
			// the board was never touched; the view reverts the optimistic move when we return false
			await waitAnimations();
			return false;
		}

		const applied = board.move(move.from, move.to, move.promotion);
		playSoundIf(!!applied?.captured);

		if (game.isComplete()) {
			onComplete();
			return true;
		}

		await waitAnimations();
		await new Promise((resolve) => setTimeout(resolve, settings.computerMoveDelay));
		const computerMove = game.getCorrectMoveAt(game.currentIndex);
		game.tryMove(
			{ from: computerMove.from, to: computerMove.to, promotion: computerMove.promotion },
			true
		);
		const appliedReply = board.move(computerMove.from, computerMove.to, computerMove.promotion);
		playSoundIf(!!appliedReply?.captured);
		await waitAnimations();
		return true;
	}

	async function startGame() {
		if (!game || !board) return;
		await waitAnimations();
		const computerMove = game.getCorrectMoveAt(game.currentIndex);
		game.tryMove(
			{ from: computerMove.from, to: computerMove.to, promotion: computerMove.promotion },
			true
		);
		board.load(game.getFenAt(game.currentIndex), game.lastMoveAt(game.currentIndex));
		playSoundIf(computerMove.captured !== undefined);
	}

	const onHint = () => {
		if (!game) return;
		const move = game.getCorrectMoveAt(game.currentIndex);
		hintSquare = hintSquare === move.from ? null : move.from;
	};

	const onSolution = async () => {
		if (!game) return;
		const move = game.getCorrectMoveAt(game.currentIndex);
		await onMove({ from: move.from, to: move.to, promotion: move.promotion });
	};

	function showPositionAt(index: number, sound: { play: boolean; capture: boolean }) {
		if (!game || !board) return;
		game.jumpTo(index);
		board.load(game.getFenAt(game.currentIndex), game.lastMoveAt(game.currentIndex));
		if (sound.play) playSoundIf(sound.capture);
	}

	const onJumpToIndex = (index: number) => showPositionAt(index, { play: false, capture: false });

	const onReset = () => showPositionAt(0, { play: false, capture: false });

	const onBack = () => {
		if (!game || !canGoBack) return;
		showPositionAt(game.currentIndex - 1, { play: false, capture: false });
	};

	const onForward = () => {
		if (!game || !canGoForward) return;
		const move = game.getCorrectMoveAt(game.currentIndex);
		showPositionAt(game.currentIndex + 1, { play: true, capture: move.captured !== undefined });
	};

	const onEnd = () => {
		if (!game) return;
		showPositionAt(game.latestIndex, { play: false, capture: false });
	};

	let playerMoveResult = $derived.by(() => {
		const lastPlayerMove = game?.movesPlayed.findLast((it) => !it.isComputer);
		if (!lastPlayerMove) return undefined;
		return (lastPlayerMove.isCorrect ? 'correct' : 'wrong') as 'correct' | 'wrong';
	});

	const onComplete = () => {
		currentCollection.setPuzzleResult(id, true);
	};

	const onNext = () => {
		if (currentCollection) {
			const result = currentCollection.getFirstUnsolved();
			if (!result) {
				console.error('No next puzzle');
				return;
			}
			navigate(`/puzzle/:id`, { params: { id: result.puzzleId } });
		}
	};

	const hasNext = $derived(currentCollection.next(id) !== undefined);
</script>

<!-- auto-rows-auto so grid cell's size is based on element. Important for the chessboard
     content-start so grid cell elements start at the top. -->
<SimplePage
	class=" md:space-y-0 grid grid-cols-1 md:grid-cols-[1fr_330px] lg:grid-cols-[auto_1fr_330px] auto-rows-auto content-start md:gap-x-8 md:gap-y-2 md:px-8 max-w-[1400px] mx-auto"
>
	<!-- First row  -->
	<aside class="space-y-1 shrink-0 max-h-[700px] hidden lg:flex">
		<CurrentCollectionView
			bind:this={currentCollectionViewEl}
			currentId={id}
			class="hidden md:flex"
		/>
	</aside>
	<aside class="lg:hidden w-full md:col-span-2 lg:col-span-1">
		<MobileCurrentCollectionView
			bind:this={mobileCollectionViewEl}
			currentId={id}
			open={openMobileCollectionView}
			class="block lg:hidden"
		/>
	</aside>

	<section class="aspect-square md:max-h-[700px]">
		{#if puzzleResource.error}
			<div class="rounded-lg border-2 border-dotted border-error-100-900 aspect-square"></div>
		{:else if puzzleResource.loading}
			<Chessground fen="8/8/8/8/8/8/8/8" class="animate-pulse" />
		{:else if puzzleResource.current && game && board}
			<Chessboard
				bind:this={chessboard}
				{board}
				{onMove}
				{orientation}
				{interactive}
				animationSpeed={settings.animationSpeed}
				{hintSquare}
			/>
		{/if}
	</section>

	<aside class="hidden md:block flex-col w-full max-h-[700px]">
		{#if puzzleResource.error}
			<div class="flex flex-1 rounded-lg border-2 border-dotted border-error-100-900"></div>
		{:else if puzzleResource.loading}
			<div class="placeholder h-full"></div>
		{:else if puzzleResource.current && game !== null}
			<MoveTable
				currentIndex={game.currentIndex}
				latestIndex={game.latestIndex}
				movesPlayed={game.movesPlayed}
				playerColor={game.getPlayerColor()}
				{onJumpToIndex}
				class="hidden md:block"
			/>
			<MoveFeedback
				playerColor={game.getPlayerColor()}
				{isComplete}
				moveResult={playerMoveResult}
				{onHint}
				{onSolution}
				{hasNext}
				{onNext}
			/>
			<JumpRow
				{onReset}
				{onBack}
				{onForward}
				{onEnd}
				canGoBack={canGoBack || false}
				canGoForward={canGoForward || false}
				bind:preferences={preferencesState.current}
			/>
		{/if}
	</aside>

	<!-- Second row -->
	<aside class="hidden lg:flex"></aside>
	<section class="hidden md:flex">
		{#if puzzleResource.error}
			<div class="flex flex-1 rounded-lg border-2 border-dotted border-error-100-900"></div>
		{:else if puzzleResource.loading}
			<div class="flex-1 placeholder h-[77px]"></div>
		{:else if puzzleResource.current && game && puzzle !== undefined}
			<PuzzleDescription open={openDescription} {puzzle} class="hidden md:block" />
		{/if}
	</section>

	<aside class="flex flex-col gap-y-2 md:hidden w-full">
		{#if puzzleResource.current && game && puzzle !== undefined}
			<JumpRow
				{onReset}
				{onBack}
				{onForward}
				{onEnd}
				canGoBack={canGoBack || false}
				canGoForward={canGoForward || false}
				bind:preferences={preferencesState.current}
			/>
			<MoveFeedback
				playerColor={game.getPlayerColor()}
				{isComplete}
				moveResult={playerMoveResult}
				{onHint}
				{onSolution}
				{hasNext}
				{onNext}
			/>
			<MobilePuzzleDescription bind:open={openDescription} {puzzle} class="block mb-1 md:hidden" />
		{/if}
	</aside>
</SimplePage>
