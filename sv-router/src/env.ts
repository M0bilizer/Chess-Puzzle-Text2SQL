import { createEnv } from '@t3-oss/env-core';
import * as v from 'valibot';

/**
 * Validated environment variables. Validation runs at app startup, so a missing
 * or malformed variable fails immediately with a clear message.
 * Copy .env.example to .env and fill in the values.
 */
export const env = createEnv({
	clientPrefix: 'VITE_',
	client: {
		// Base URL of the backend API, e.g. https://your-backend.up.railway.app
		VITE_API_URL: v.pipe(v.string(), v.url()),
		// Optional: serve the app from a subpath, e.g. "app" (no slashes)
		VITE_BASE_PATH: v.optional(v.pipe(v.string(), v.minLength(1)))
	},
	runtimeEnv: import.meta.env,
	emptyStringAsUndefined: true
});
