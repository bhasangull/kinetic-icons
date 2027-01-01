export function iconSound() {
	let audio: AudioContext | undefined;
	let lastMove = -1;
	function unlock() {
		if (typeof AudioContext === 'undefined') return;
		audio ??= new AudioContext();
		if (audio.state === 'suspended') void audio.resume();
	}
	function pulse(hz: number, end: number, volume: number, length: number, delay = 0) {
		if (!audio) return;
		const start = audio.currentTime + delay;
		const voice = audio.createOscillator();
		const gain = audio.createGain();
		voice.frequency.setValueAtTime(hz, start);
		voice.frequency.exponentialRampToValueAtTime(end, start + length * 0.55);
		gain.gain.setValueAtTime(0, start);
		gain.gain.linearRampToValueAtTime(volume, start + 0.002);
		gain.gain.exponentialRampToValueAtTime(0.00001, start + length);
		voice.connect(gain).connect(audio.destination);
		voice.start(start);
		voice.stop(start + length);
	}
	function tap(hz: number, volume: number, delay = 0) {
		pulse(hz, hz * 0.61, volume, 0.067, delay);
		pulse(hz * 3.19, hz * 1.7, volume * 0.38, 0.024, delay);
	}
	function play(action: 'lift' | 'move' | 'drop' | 'press', name = '', isActive = true) {
		unlock();
		if (!audio) return;
		switch (action) {
			case 'lift': {
				lastMove = audio.currentTime;
				pulse(430, 830, 0.055, 0.092);
				return;
			}
			case 'move': {
				if (audio.currentTime - lastMove < 0.068) return;
				lastMove = audio.currentTime;
				tap(845, 0.019);
				return;
			}
			case 'drop': {
				tap(420, 0.072);
				tap(620, 0.025, 0.027);
				return;
			}
			case 'press': {
				switch (name) {
					case 'Bell': {
						const hz = isActive ? 1130 : 950;
						pulse(hz, hz * 0.998, 0.039, 0.39);
						pulse(hz * 2.61, hz * 2.6, 0.012, 0.185);
						return;
					}
					case 'Heart': {
						pulse(244, 104, 0.095, 0.135);
						pulse(211, 105, 0.069, 0.143, 0.114);
						return;
					}
					case 'Camera':
					case 'Lock':
					case 'Archive': {
						tap(1010, 0.045);
						tap(isActive ? 446 : 670, 0.067, name === 'Camera' ? 0.065 : 0.036);
						return;
					}
					default: {
						tap(isActive ? 730 : 565, 0.055);
					}
				}
			}
		}
	}
	function dispose() {
		void audio?.close();
		audio = undefined;
		lastMove = -1;
	}
	return { play, unlock, dispose };
}
