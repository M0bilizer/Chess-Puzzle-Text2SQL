import { Board, type BoardSnapshot } from '../core/board';

/**
 * Reactive facade around the headless Board core.
 * The core stays pure; this store just mirrors its snapshots into $state.
 */
export class BoardStore {
	readonly core: Board;
	snapshot = $state<BoardSnapshot | undefined>(undefined);

	constructor(fen: string) {
		this.core = new Board(fen);
		this.core.subscribe((s) => (this.snapshot = s));
	}

	move(from: string, to: string, promotion?: string) {
		return this.core.move(from, to, promotion);
	}

	load(fen: string, lastMove?: [string, string]) {
		this.core.load(fen, lastMove);
	}

	isPromotion(from: string, to: string) {
		return this.core.isPromotion(from, to);
	}
}
