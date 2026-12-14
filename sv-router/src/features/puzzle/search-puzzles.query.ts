import { apiClient } from '@/common/api/client';
import { queryOptions } from '@tanstack/svelte-query';
import { setMany } from 'idb-keyval';

import { puzzleDb, searchCache } from './cache';
import type { Puzzle } from './core/types';
import { searchPuzzles } from './puzzle.api';
import type { SearchParams } from './puzzle.schema';

/**
 * GET /api/puzzles — the LLM-backed text2sql search.
 * Also caches each returned puzzle individually so the puzzle page loads instantly.
 * The queryFn serves from the idb cache first, so repeated searches are instant.
 */
export function searchPuzzlesOptions(params: SearchParams) {
	return queryOptions({
		queryKey: ['puzzles', 'search', params.search],
		staleTime: Infinity,
		queryFn: async (): Promise<Puzzle[]> => {
			const cached = await searchCache.get(params.search);
			if (cached !== undefined) return cached;
			const results = await searchPuzzles(apiClient, params);
			await setMany(
				results.map((p) => [p.puzzleId, p] as [string, Puzzle]),
				puzzleDb
			);
			await searchCache.set(params.search, results);
			return results;
		}
	});
}
