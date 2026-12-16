import { Chess, type Move, type Square, SQUARES } from 'chess.js';

/**
 * Headless chessboard state. Pure TypeScript — no Svelte, no DOM.
 * Renders nothing; consumers subscribe and read snapshots.
 */
export type BoardSnapshot = {
	fen: string;
	turnColor: 'white' | 'black';
	check: 'white' | 'black' | undefined;
	dests: Map<Square, Square[]>;
	lastMove: [string, string] | undefined;
};

export class Board {
	private chess: Chess;
	private lastMove: [string, string] | undefined;
	private listeners = new Set<(snapshot: BoardSnapshot) => void>();

	constructor(fen: string) {
		this.chess = new Chess(fen);
	}

	/** Immediately calls fn with the current snapshot, then on every change. Returns an unsubscribe function. */
	subscribe(fn: (snapshot: BoardSnapshot) => void): () => void {
		this.listeners.add(fn);
		fn(this.snapshot());
		return () => {
			this.listeners.delete(fn);
		};
	}

	/** Replace the position entirely (puzzle load, history jump, reset). */
	load(fen: string, lastMove?: [string, string]): void {
		this.chess.load(fen);
		this.lastMove = lastMove;
		this.emit();
	}

	/** Apply a move. Returns the applied move, or null if illegal. Never throws. */
	move(from: string, to: string, promotion?: string): Move | null {
		let move: Move;
		try {
			move = this.chess.move({ from, to, promotion });
		} catch {
			return null;
		}
		this.lastMove = [move.from, move.to];
		this.emit();
		return move;
	}

	isPromotion(from: string, to: string): boolean {
		const piece = this.chess.get(from as Square);
		if (!piece || piece.type !== 'p') return false;

		const row = to[1];
		return (piece.color === 'w' && row === '8') || (piece.color === 'b' && row === '1');
	}

	snapshot(): BoardSnapshot {
		const turnColor = this.chess.turn() === 'w' ? ('white' as const) : ('black' as const);
		const dests = new Map<Square, Square[]>();
		for (const s of SQUARES) {
			const ms = this.chess.moves({ square: s, verbose: true });
			if (ms.length) {
				dests.set(
					s,
					ms.map((m) => m.to)
				);
			}
		}
		return {
			fen: this.chess.fen(),
			turnColor,
			check: this.chess.inCheck() ? turnColor : undefined,
			dests,
			lastMove: this.lastMove
		};
	}

	private emit(): void {
		const snapshot = this.snapshot();
		this.listeners.forEach((fn) => fn(snapshot));
	}
}
