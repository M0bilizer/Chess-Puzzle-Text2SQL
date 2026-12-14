import { env } from '@/env';
import { puzzleSchema } from '@/features/puzzle/puzzle.schema';
import { createFetch, createSchema } from '@better-fetch/fetch';

const baseURL = env.VITE_API_URL;

/**
 * Every feature registers its contract here, so all endpoints used by the
 * frontend are identifiable in one place.
 */
export const apiSchema = createSchema(
	{
		...puzzleSchema.schema
	},
	{ baseURL }
);

/**
 * The generic API client: better-fetch bound to the merged schema.
 * Feature queries receive this (or any compatible client) as a dependency.
 */
export const apiClient = createFetch({
	baseURL,
	schema: apiSchema
});

export type ApiClient = typeof apiClient;
