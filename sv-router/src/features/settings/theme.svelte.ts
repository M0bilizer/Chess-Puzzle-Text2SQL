import { PersistedState } from 'runed';

export type Mode = 'light' | 'dark' | 'system';
export type ThemeId =
	| 'pine-light'
	| 'pine-dark'
	| 'catppuccin-latte'
	| 'catppuccin-frappe'
	| 'catppuccin-macchiato'
	| 'catppuccin-mocha';

export const LIGHT_THEMES: { id: ThemeId; label: string }[] = [
	{ id: 'pine-light', label: 'Pine' },
	{ id: 'catppuccin-latte', label: 'Catppuccin Latte' }
];
export const DARK_THEMES: { id: ThemeId; label: string }[] = [
	{ id: 'pine-dark', label: 'Pine' },
	{ id: 'catppuccin-mocha', label: 'Catppuccin Mocha' },
	{ id: 'catppuccin-frappe', label: 'Catppuccin Frappe' },
	{ id: 'catppuccin-macchiato', label: 'Catppuccin Macchiato' }
];

type ThemePrefs = {
	mode: Mode;
	lightTheme: ThemeId;
	darkTheme: ThemeId;
};

class ThemeStore {
	private prefs = new PersistedState<ThemePrefs>('theme', {
		mode: 'system',
		lightTheme: 'pine-light',
		darkTheme: 'pine-dark'
	});
	private systemMode = $state<'light' | 'dark'>(
		window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
	);

	resolvedMode = $derived(
		this.prefs.current.mode === 'system' ? this.systemMode : this.prefs.current.mode
	);
	isDarkMode = $derived(this.resolvedMode === 'dark');
	activeTheme = $derived(
		this.isDarkMode ? this.prefs.current.darkTheme : this.prefs.current.lightTheme
	);

	get mode() {
		return this.prefs.current.mode;
	}
	set mode(v: Mode) {
		this.prefs.current.mode = v;
	}
	get lightTheme() {
		return this.prefs.current.lightTheme;
	}
	set lightTheme(v: ThemeId) {
		this.prefs.current.lightTheme = v;
	}
	get darkTheme() {
		return this.prefs.current.darkTheme;
	}
	set darkTheme(v: ThemeId) {
		this.prefs.current.darkTheme = v;
	}

	constructor() {
		window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
			this.systemMode = e.matches ? 'dark' : 'light';
		});
		$effect.root(() => {
			$effect(() => {
				document.documentElement.setAttribute('data-mode', this.resolvedMode);
				document.documentElement.setAttribute('data-theme', this.activeTheme);
			});
		});
		document.documentElement.setAttribute('data-mode', this.resolvedMode);
		document.documentElement.setAttribute('data-theme', this.activeTheme);
	}

	setMode(mode: Mode) {
		this.prefs.current.mode = mode;
	}

	setTheme(theme: ThemeId) {
		if (this.isDarkMode) this.prefs.current.darkTheme = theme;
		else this.prefs.current.lightTheme = theme;
	}

	toggleMode() {
		this.setMode(this.isDarkMode ? 'light' : 'dark');
	}
}

export const theme = new ThemeStore();
