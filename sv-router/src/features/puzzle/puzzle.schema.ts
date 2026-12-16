import { createSchema } from '@better-fetch/fetch';
import * as v from 'valibot';

const puzzleValidator = v.object({
	puzzleId: v.string(),
	fen: v.string(),
	moves: v.string(),
	rating: v.number(),
	ratingDeviation: v.number(),
	popularity: v.number(),
	nbPlays: v.number(),
	themes: v.string(),
	gameUrl: v.string(),
	openingTags: v.nullable(v.string())
});

export const searchQuery = v.object({
	search: v.pipe(v.string(), v.minLength(1)),
	template: v.optional(v.string()),
	model: v.optional(v.string())
});

export type SearchParams = v.InferInput<typeof searchQuery>;

/**
 * The puzzle feature's API contract: endpoints with their request (query/params)
 * and response validators. The common apiClient merges this with every other feature's schema.
 */
export const puzzleSchema = createSchema({
	'@get/api/puzzles': {
		query: searchQuery,
		output: v.array(puzzleValidator)
	},
	'@get/api/puzzles/:id': {
		params: v.object({ id: v.pipe(v.string(), v.minLength(1)) }),
		output: puzzleValidator
	}
});
