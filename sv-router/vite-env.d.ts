interface ImportMetaEnv {
	// backend api base url, validated in src/env.ts
	readonly VITE_API_URL: string;
	readonly VITE_BASE_PATH: string | undefined;
}

interface ImportMeta {
	readonly env: ImportMetaEnv;
}
