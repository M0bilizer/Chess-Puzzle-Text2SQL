import Puzzle from '@/features/puzzle/+puzzle.svelte';
import PuzzleLayout from '@/features/puzzle/puzzle-layout.svelte';

import Home from './+home.svelte';

export const puzzleRoutes = {
	'/': {
		'/': Home,
		layout: PuzzleLayout
	},
	'/puzzle': {
		'/:id': Puzzle,
		layout: PuzzleLayout
	}
};
