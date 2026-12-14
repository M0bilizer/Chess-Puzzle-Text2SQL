import { createStore, del, get, set } from 'idb-keyval';

import type { Puzzle } from './core/types';

/**
 * Minimal key-value cache used by queries to decide whether the API needs to be called.
 */
export type CacheStore<T> = {
	get: (key: string) => Promise<T | undefined>;
	set: (key: string, value: T) => Promise<unknown>;
	del?: (key: string) => Promise<unknown>;
};

export const puzzleDb = createStore('puzzleId', 'keyval');
export const searchDb = createStore('search', 'keyval');

export const puzzleCache: CacheStore<Puzzle> = {
	get: (key) => get<Puzzle>(key, puzzleDb),
	set: (key, value) => set(key, value, puzzleDb),
	del: (key) => del(key, puzzleDb)
};

export const searchCache: CacheStore<Puzzle[]> = {
	get: (key) => get<Puzzle[]>(key, searchDb),
	set: (key, value) => set(key, value, searchDb),
	del: (key) => del(key, searchDb)
};
