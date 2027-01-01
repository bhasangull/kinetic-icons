// Paths share a 24-unit grid. The second path is the movable part.
export const icons = [
	[
		'Seç',
		'Select',
		'',
		'M5 4 20 11 13 13 10 20Z',
		'rotate(-15deg)',
		'translate(-2px,-2px) scale(.83)',
	],
	[
		'Yazı',
		'Type',
		'M4 7V4H20V7',
		'M12 4V20M8 20H16',
		'translateY(-2px)',
		'translateY(2px) scaleX(1.45)',
	],
	[
		'Kalem',
		'Pencil',
		'M4 20H20',
		'M5 16 6 12 16 2 20 6 10 16 5 17ZM14 4 18 8',
		'rotate(-14deg) translateY(-1px)',
		'translate(3px,1px) rotate(9deg)',
	],
	[
		'Fotoğraf',
		'Photo',
		'M6 4H18Q21 4 21 7V17Q21 20 18 20H6Q3 20 3 17V7Q3 4 6 4ZM3 16 9 10 14 15 17 12 21 16',
		'M17 8.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 1 1 3 0',
		'translate(-2px,-2px)',
		'scale(1.6)',
	],
	[
		'Katmanlar',
		'Layers',
		'M3 12 12 17 21 12M3 16 12 21 21 16',
		'M3 8 12 3 21 8 12 13Z',
		'translateY(-2.5px)',
		'translateY(3px)',
	],
	[
		'Hizala',
		'Align',
		'M4 3V21M8 6H17',
		'M8 12H21M8 18H14',
		'translateX(2px)',
		'translateX(-2px) scaleX(.7)',
	],
	[
		'Büyüt',
		'Zoom in',
		'M17 10A7 7 0 1 1 3 10 7 7 0 1 1 17 10ZM15 15 21 21',
		'M7 10H13M10 7V13',
		'rotate(90deg)',
		'scale(1.6) rotate(180deg)',
	],
	['Oynat', 'Play', '', 'M7 4 20 12 7 20Z', 'translateX(1.6px)', 'translateX(4px) scale(.75)'],
	[
		'Ses',
		'Volume',
		'M3 9H7L12 5V19L7 15H3Z',
		'M16 9Q19 12 16 15M19 6Q25 12 19 18',
		'scaleY(1.22)',
		'translateX(2px) scaleY(.65)',
	],
	[
		'Müzik',
		'Music',
		'M10 16V6L20 4V14',
		'M10 17a3.5 2.5 0 1 1-7 0 3.5 2.5 0 1 1 7 0M20 15a3.5 2.5 0 1 1-7 0 3.5 2.5 0 1 1 7 0',
		'rotate(-10deg)',
		'translateY(-3px) rotate(10deg)',
	],
	[
		'Mikrofon',
		'Microphone',
		'M5 11a7 7 0 0 0 14 0M12 18V21M9 21H15',
		'M9 6a3 3 0 0 1 6 0V11a3 3 0 0 1-6 0Z',
		'translateY(-1px) scaleY(1.1)',
		'scaleY(.63)',
	],
	[
		'Karıştır',
		'Shuffle',
		'M3 6Q8 6 12 12T21 18M3 18Q7 18 10 15M14 9Q17 6 21 6',
		'M18 3 21 6 18 9M18 15 21 18 18 21',
		'translateX(1.5px)',
		'scaleY(-1)',
	],
	[
		'Tekrarla',
		'Repeat',
		'',
		'M4 10V8Q4 5 7 5H20L17 2M20 5 17 8M20 14V16Q20 19 17 19H4L7 22M4 19 7 16',
		'rotate(25deg)',
		'rotate(180deg)',
	],
	[
		'Ekrana sığdır',
		'Fit',
		'M9 9H15V15H9Z',
		'M3 8V4H8M16 4H21V8M21 16V20H16M8 20H3V16',
		'scale(1.13)',
		'scale(.72)',
	],
	[
		'Zil',
		'Bell',
		'M10 20Q12 22 14 20',
		'M4 17H20Q18 15 18 10a6 6 0 0 0-12 0Q6 15 4 17ZM12 4V2',
		'rotate(-15deg)',
		'rotate(23deg)',
	],
	[
		'Kalp',
		'Heart',
		'',
		'M12 20C9 17 3 14 3 9A5 5 0 0 1 12 6A5 5 0 0 1 21 9C21 14 15 17 12 20Z',
		'scale(1.13)',
		'scale(.76)',
	],
	[
		'Güneş',
		'Sun',
		'M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
		'M12 2V4M12 20V22M2 12H4M20 12H22M5 5 6.5 6.5M17.5 17.5 19 19M5 19 6.5 17.5M17.5 6.5 19 5',
		'rotate(45deg)',
		'rotate(135deg) scale(.8)',
	],
	[
		'Ay',
		'Moon',
		'M20 15A9 9 0 0 1 9 3 9 9 0 1 0 20 15Z',
		'M17 3V9M14 6H20',
		'rotate(45deg)',
		'scale(1.55) rotate(135deg)',
	],
	[
		'Kilit',
		'Lock',
		'M5 10H19V21H5ZM12 14V17',
		'M8 10V7a4 4 0 0 1 8 0V10',
		'translateY(-2px) rotate(-14deg)',
		'translateY(2px)',
	],
	[
		'Göz',
		'Eye',
		'M2 12Q12 -3 22 12Q12 27 2 12Z',
		'M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
		'translateX(2.8px)',
		'scaleY(.12)',
	],
	[
		'İndir',
		'Download',
		'M4 16V20H20V16',
		'M12 3V15M7 10 12 15 17 10',
		'translateY(-2px)',
		'translateY(3px)',
	],
	[
		'Gönder',
		'Send',
		'',
		'M3 10 21 3 14 21 11 13ZM11 13 21 3',
		'translate(1px,-1px) rotate(7deg)',
		'translate(5px,-5px) scale(.6)',
	],
	[
		'Çöp kutusu',
		'Trash',
		'M5 8 6 20H18L19 8M10 11V17M14 11V17',
		'M3 6H21M9 6V3H15V6',
		'translateY(-2px) rotate(-9deg)',
		'rotate(16deg) translateY(-2px)',
	],
	[
		'Saat',
		'Clock',
		'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0',
		'M12 6V12L16 14',
		'rotate(45deg)',
		'rotate(210deg)',
	],
	[
		'Kamera',
		'Camera',
		'M3 7H7L9 4H15L17 7H21V20H3Z',
		'M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
		'scale(1.2)',
		'scale(.45)',
	],
	[
		'Pusula',
		'Compass',
		'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0',
		'M7 17 10 10 17 7 14 14Z',
		'rotate(-35deg)',
		'rotate(130deg)',
	],
	[
		'Bayrak',
		'Flag',
		'M5 3V21',
		'M5 5Q9 2 13 5T21 5V14Q17 17 13 14T5 14',
		'skewY(-10deg)',
		'scaleX(.62)',
	],
	[
		'Arşiv',
		'Archive',
		'M4 9V20H20V9M10 13H14',
		'M3 4H21V9H3Z',
		'translateY(-2px)',
		'translateY(2px) scaleY(.65)',
	],
	[
		'Şimşek',
		'Bolt',
		'',
		'M14 2 4 14H11L10 22 20 10H13Z',
		'rotate(9deg) scale(1.09)',
		'translate(-2px,3px) scale(.82)',
	],
	[
		'Ayarlar',
		'Settings',
		'M3 7H7M11 7H21M3 17H13M17 17H21',
		'M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
		'scaleX(.55)',
		'scaleX(-1)',
	],
] as const;
export type Spot = { row: number; index: number };
export type Board = number[][];
export const columns = 8;
export const initial = () => [
	icons.slice(0, 7).map((_, i) => i),
	icons.slice(7, 14).map((_, i) => i + 7),
	icons.slice(14).map((_, i) => i + 14),
];
export function locate(board: Board, id: number): Spot {
	const row = board.findIndex((items) => items.includes(id));
	return { row, index: board[row].indexOf(id) };
}
export function place(board: Board, id: number, target: Spot) {
	const next = board.map((items) => [...items]);
	const origin = locate(board, id);
	const dest = next[target.row];
	const index = Math.max(0, Math.min(target.index, dest.length));
	if (origin.row !== target.row && target.row < 2 && dest.length === columns) {
		const slot = Math.min(index, columns - 1);
		next[origin.row][origin.index] = dest[slot];
		dest[slot] = id;
	} else {
		next[origin.row].splice(origin.index, 1);
		dest.splice(index, 0, id);
	}
	return next;
}
