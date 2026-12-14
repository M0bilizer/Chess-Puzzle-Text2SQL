import { apiClient } from '@/common/api/client';
import { createQuery } from '@tanstack/svelte-query';

import { puzzleCache } from './cache';
import type { Puzzle } from './core/types';
import { getPuzzle } from './puzzle.api';

/**
 * GET /api/puzzles/:id — TanStack query keyed by puzzle id.
 * The queryFn serves from the idb cache first, so revisited puzzles load instantly.
 */
export function usePuzzle(id: () => string | undefined) {
	return createQuery(() => {
		const key = id();
		return {
			queryKey: ['puzzle', key],
			enabled: key !== undefined,
			staleTime: Infinity,
			queryFn: async (): Promise<Puzzle> => {
				const cached = await puzzleCache.get(key!);
				if (cached !== undefined) return cached;
				const puzzle = await getPuzzle(apiClient, key!);
				await puzzleCache.set(key!, puzzle);
				return puzzle;
			}
		};
	});
}
