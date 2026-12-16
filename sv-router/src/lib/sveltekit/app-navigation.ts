// Minimal shim for SvelteKit's $app/navigation (sv-router app).
export function afterNavigate(_cb: (navigation: unknown) => void): () => void {
	return () => {};
}

export function beforeNavigate(_cb: (navigation: { cancel: () => void }) => void): () => void {
	return () => {};
}

export async function goto(url: string | URL): Promise<void> {
	window.location.assign(String(url));
}

export async function invalidateAll(): Promise<void> {}

export async function invalidate(_url: unknown): Promise<void> {}

export function pushState(_url: string, _state: unknown): void {}

export function replaceState(_url: string, _state: unknown): void {}
