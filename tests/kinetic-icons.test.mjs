import assert from 'node:assert/strict';
import test from 'node:test';
import { columns, icons, initial, locate, place } from '../src/components/lab/kinetic-icons.ts';

test('First removal closes the pool gap across rows without changing the original', () => {
	const original = initial();
	const next = place(original, 14, { row: 0, index: 2 });
	assert.deepEqual(next[0], [0, 1, 14, 2, 3, 4, 5, 6]);
	assert.deepEqual(next[2], original[2].slice(1));
	assert.deepEqual(locate(next, 22), { row: 2, index: 7 });
	assert.deepEqual(place(next, 14, { row: 2, index: 0 }), original);
	assert.deepEqual(original, initial());
});

test('A full toolbar swaps the displaced icon into the exact source slot', () => {
	const full = place(initial(), 14, { row: 1, index: 7 });
	for (const id of [0, 15, 29]) {
		const swapped = place(full, id, { row: 1, index: 4 });
		assert.deepEqual(locate(swapped, 11), locate(full, id));
		assert.deepEqual(place(swapped, 11, { row: 1, index: 4 }), full);
	}
	assert.deepEqual(place(full, 14, { row: 1, index: 0 })[1], [14, 7, 8, 9, 10, 11, 12, 13]);
});

test('Every icon stays unique and reachable through repeated moves', () => {
	let board = initial();
	const ids = icons.map((_, i) => i);
	assert.equal(ids.length, 30);
	for (const field of [0, 1])
		assert.equal(new Set(icons.map((icon) => icon[field])).size, ids.length);
	for (let i = 0; i < 1200; i++) {
		const id = (i * 17) % ids.length;
		const row = (i + Math.floor(i / 30)) % 3;
		board = place(board, id, { row, index: (i * 7) % 32 });
		assert.equal(locate(board, id).row, row);
		assert.ok(board[0].length <= columns && board[1].length <= columns);
		assert.deepEqual(
			board.flat().toSorted((a, b) => a - b),
			ids,
		);
	}
});
