import { type MoveInput, type MoveRecord, PuzzleGame } from '../core/puzzle-game';
import type { Puzzle } from '../core/types';

/**
 * Reactive facade around the headless PuzzleGame core.
 * The core stays pure; this store just mirrors its state into $state.
 */
export class GameStore {
	readonly game: PuzzleGame;

	currentIndex = $state(0);
	latestIndex = $state(0);
	movesPlayed = $state<MoveRecord[]>([]);

	constructor(puzzle: Puzzle) {
		this.game = new PuzzleGame(puzzle);
		this.game.onChange(() => this.sync());
		this.sync();
	}

	private sync() {
		this.currentIndex = this.game.currentIndex;
		this.latestIndex = this.game.latestIndex;
		this.movesPlayed = [...this.game.movesPlayed];
	}

	tryMove(input: MoveInput, isComputer = false) {
		return this.game.tryMove(input, isComputer);
	}

	jumpTo(index: number) {
		this.game.jumpTo(index);
	}

	getFenAt(index: number) {
		return this.game.getFenAt(index);
	}

	getCorrectMoveAt(index: number) {
		return this.game.getCorrectMoveAt(index);
	}

	lastMoveAt(index: number) {
		return this.game.lastMoveAt(index);
	}

	getTotalMoves() {
		return this.game.getTotalMoves();
	}

	isComplete() {
		return this.latestIndex >= this.getTotalMoves();
	}

	getPlayerColor() {
		return this.game.playerColor;
	}
}
