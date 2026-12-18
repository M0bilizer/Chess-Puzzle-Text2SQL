import SETTINGS from '@/features/settings/+settings.svelte';

import SettingLayout from './setting-layout.svelte';

export const settingsRoutes = {
	'/settings': {
		layout: SettingLayout,
		'/': SETTINGS
	}
};
