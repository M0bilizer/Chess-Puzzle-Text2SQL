import type { ApiClient } from '@/common/api/client';
import { IOError } from '@/common/types/error';

import type { Puzzle } from './core/types';
import type { SearchParams } from './puzzle.schema';

/**
 * Unwraps a contract call. Schema validation errors are thrown by better-fetch and
 * deliberately NOT caught: a contract mismatch is a code error and should surface
 * immediately in tests/dev. Only HTTP/network failures are mapped to IOError.
 */
async function unwrap<T>(promise: Promise<{ data: T | null; error: unknown }>): Promise<T> {
	const { data, error } = await promise;
	if (error) throw new IOError();
	return data!;
}

/** GET /api/puzzles/:id — pure contract call, no caching here. */
export function getPuzzle(client: ApiClient, id: string): Promise<Puzzle> {
	return unwrap(client<Puzzle>('@get/api/puzzles/:id', { params: { id } }));
}

/** GET /api/puzzles?search=... — pure contract call, no caching here. */
export function searchPuzzles(client: ApiClient, params: SearchParams): Promise<Puzzle[]> {
	return unwrap(client<Puzzle[]>('@get/api/puzzles', { query: params }));
}
