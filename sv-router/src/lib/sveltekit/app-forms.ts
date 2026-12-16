// Minimal shim for SvelteKit's $app/forms (sv-router app, SPA-mode SuperForms).
type EnhanceCallback = (params: {
	form: HTMLFormElement;
	formData: FormData;
	action: URL;
	cancel: () => void;
	submitter: HTMLElement | null;
	controller: AbortController;
}) => Promise<unknown> | unknown;

export function enhance(form: HTMLFormElement, callback?: EnhanceCallback) {
	const handler = async (event: SubmitEvent) => {
		event.preventDefault();
		if (!callback) return;
		await callback({
			form,
			formData: new FormData(form, (event.submitter as HTMLElement | null) ?? null),
			action: new URL(form.action || window.location.href),
			cancel: () => {},
			submitter: event.submitter as HTMLElement | null,
			controller: new AbortController()
		});
	};
	form.addEventListener('submit', handler);
	return {
		destroy() {
			form.removeEventListener('submit', handler);
		}
	};
}

export async function applyAction(_result: unknown): Promise<void> {}

export function deserialize(_body: string): never {
	throw new Error('deserialize is not supported in the sv-router shim');
}
