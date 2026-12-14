import { Chess, type Move, type Square } from 'chess.js';

import type { Puzzle } from './types';
import { getPlayerColor } from './utils';

export type MoveInput = {
	from: string;
	to: string;
	promotion?: string;
};

export type MoveRecord = {
	index: number;
	move: Move;
	isComputer: boolean;
	isCorrect: boolean;
};

/* This acts as the move validation, kinda like a clientside dto */
export class PuzzleEngine {
	private solutionMoves: string[];

	constructor(puzzle: Puzzle) {
		this.solutionMoves = puzzle.moves.trim().split(/\s+/);
	}

	getSolutionMoveAt(index: number): string | undefined {
		return this.solutionMoves[index] || undefined;
	}

	getTotalMoves(): number {
		return this.solutionMoves.length;
	}

	validateMove(move: Move, expectedMove: string): boolean {
		const uciMove = `${move.from}${move.to}${move.promotion || ''}`;
		return uciMove === expectedMove;
	}
}

/**
 * Headless puzzle game logic. Pure TypeScript — no Svelte, no DOM.
 * Owns the solution, the precomputed positions and the move history.
 * The board is never touched here; the caller decides what to render.
 */
export class PuzzleGame {
	private engine: PuzzleEngine;
	private fens: string[];
	readonly playerColor: 'w' | 'b';

	currentIndex = 0;
	latestIndex = 0;
	readonly movesPlayed: MoveRecord[] = [];

	private listeners = new Set<() => void>();

	constructor(private puzzle: Puzzle) {
		this.engine = new PuzzleEngine(puzzle);
		this.fens = this.computeAllFens(puzzle, this.engine);
		this.playerColor = getPlayerColor(puzzle.fen);
	}

	onChange(fn: () => void): () => void {
		this.listeners.add(fn);
		return () => {
			this.listeners.delete(fn);
		};
	}

	private computeAllFens(puzzle: Puzzle, engine: PuzzleEngine): string[] {
		const chess = new Chess(puzzle.fen);
		const fens: string[] = [puzzle.fen];

		for (let i = 0; i < engine.getTotalMoves(); i++) {
			const move = engine.getSolutionMoveAt(i)!;
			chess.move(move);
			fens.push(chess.fen());
		}
		return fens;
	}

	getTotalMoves(): number {
		return this.engine.getTotalMoves();
	}

	getFenAt(index: number): string {
		if (index < 0 || index >= this.fens.length) {
			throw new Error(`Index ${index} is out of bounds`);
		}
		return this.fens[index];
	}

	getCorrectMoveAt(index: number): Move {
		if (index < 0 || index >= this.fens.length) {
			throw new Error(`Index ${index} is out of bounds`);
		}
		const chess = new Chess(this.fens[index]);
		return chess.move(this.engine.getSolutionMoveAt(index)!);
	}

	/** The move that led to the position at index, for last-move highlighting. */
	lastMoveAt(index: number): [string, string] | undefined {
		if (index <= 0 || index >= this.fens.length) return undefined;
		const move = this.getCorrectMoveAt(index - 1);
		return [move.from, move.to];
	}

	isComplete(): boolean {
		return this.latestIndex >= this.getTotalMoves();
	}

	/**
	 * Validate a move against the solution and record it.
	 * Only correct moves advance the indices. Returns whether the move was correct.
	 */
	tryMove(input: MoveInput, isComputer = false): boolean {
		const expectedMove = this.engine.getSolutionMoveAt(this.currentIndex);
		if (!expectedMove) {
			return false;
		}
		const chess = new Chess(this.fens[this.currentIndex]);
		let move: Move;
		try {
			move = chess.move({
				from: input.from as Square,
				to: input.to as Square,
				promotion: input.promotion
			});
		} catch {
			return false;
		}
		const isCorrect = this.engine.validateMove(move, expectedMove);
		this.movesPlayed.push({
			index: this.currentIndex,
			move,
			isComputer,
			isCorrect
		});
		if (isCorrect) {
			this.currentIndex++;
			this.latestIndex++;
		}
		this.emit();
		return isCorrect;
	}

	/** Jump the view cursor within the played range (history navigation). Does not affect latestIndex. */
	jumpTo(index: number): void {
		if (index < 0 || index > this.latestIndex) return;
		this.currentIndex = index;
		this.emit();
	}

	private emit(): void {
		this.listeners.forEach((fn) => fn());
	}
}
