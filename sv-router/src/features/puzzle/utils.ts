import capture_mp3 from '@/features/puzzle/assets/Capture.mp3';
import move_mp3 from '@/features/puzzle/assets/Move.mp3';
import { Sound } from 'svelte-sound';

const captured = new Sound(capture_mp3);
const move = new Sound(move_mp3);
export function playSound(isCapture: boolean) {
	if (isCapture) {
		captured.play();
	} else {
		move.play();
	}
}
