<script lang="ts">
	import { onMount } from 'svelte';
	import { prefersReducedMotion } from 'svelte/motion';
	import { columns, icons, initial, locate, place, type Spot } from './kinetic-icons';

	let { locale, autoplay = false }: { locale: 'en' | 'tr'; autoplay?: boolean } = $props();
	const instructions = $props.id();
	const tr = $derived(locale === 'tr');
	const areas = $derived(
		tr
			? ['Açık araç çubuğu', 'Koyu araç çubuğu', 'İkonlar']
			: ['Light toolbar', 'Dark toolbar', 'Icons'],
	);
	const text = (id: number) => icons[id][tr ? 0 : 1];
	const top = [0, 1.43, 3.18];
	function coords({ row, index }: Spot) {
		return { x: index % columns, y: top[row] + Math.floor(index / columns) * 1.07 };
	}
	const position = ({ x, y }: { x: number; y: number }) =>
		'translate3d(' + (x + 0.1) * 12.5 + 'cqw,' + (y + 0.1) * 12.5 + 'cqw,0)';
	let board = $state.raw(initial());
	let panel: HTMLDivElement;
	let selected = $state([0, 8, -1]);
	let lifted = $state<number>();
	let target = $state.raw<Spot>();
	let announcement = $state('');
	let preview = $state(-1);
	let moving = $state(-1);
	let releaseTimer: ReturnType<typeof setTimeout>;
	let pointer:
		| {
				key: number;
				id: number;
				x: number;
				y: number;
				left: number;
				top: number;
				unit: number;
				dx: number;
				dy: number;
				button: HTMLButtonElement;
		  }
		| undefined;
	let isSuppress = false;
	let offset = $state('');
	const layout = $derived.by(() => {
		if (lifted === undefined) return board;
		return target
			? place(board, lifted, target)
			: board.map((items) => items.filter((id) => id !== lifted));
	});
	const slots = $derived.by(() => {
		const positions: Spot[] = [];
		for (const [row, items] of layout.entries())
			for (const [index, id] of items.entries()) positions[id] = { row, index };
		return positions;
	});
	const reserve = $derived(Math.max(2, Math.ceil(board[2].length / columns)));
	function message(id: number, spot: Spot) {
		announcement = text(id) + ' · ' + areas[spot.row] + ' · ' + (spot.index + 1);
	}
	function clearRelease() {
		clearTimeout(releaseTimer);
	}
	function settle(id: number) {
		moving = id;
		clearTimeout(releaseTimer);
		releaseTimer = setTimeout(() => (moving = -1), 340);
	}
	function commit(id: number, spot: Spot) {
		board = place(board, id, spot);
		selected = selected.map((value, row) =>
			row === spot.row ? id : board[row].includes(value) ? value : -1,
		);
		settle(id);
		message(id, locate(board, id));
	}
	function down(event: PointerEvent & { currentTarget: HTMLButtonElement }, id: number) {
		if (autoplay || pointer || lifted !== undefined || !event.isPrimary || event.button !== 0)
			return;
		isSuppress = false;
		const button = event.currentTarget;
		const rect = button.getBoundingClientRect(),
			box = panel.getBoundingClientRect();
		pointer = {
			key: event.pointerId,
			id,
			x: event.clientX,
			y: event.clientY,
			dx: event.clientX - rect.left,
			dy: event.clientY - rect.top,
			left: box.left,
			top: box.top,
			unit: box.width / columns,
			button,
		};
		button.setPointerCapture(event.pointerId);
	}
	function hit(x: number, y: number): Spot | undefined {
		if (x < -0.22 || x > 8.22 || y < -0.28 || y > top[2] + reserve * 1.07 + 0.3) return;
		const row = y < 1.21 ? 0 : y < 2.48 ? 1 : 2;
		const line = row === 2 ? Math.max(0, Math.floor((y - top[2]) / 1.07)) : 0;
		const index = line * columns + Math.max(0, Math.min(columns - 1, Math.floor(x)));
		return { row, index: Math.min(index, board[row].length) };
	}
	function move(event: PointerEvent) {
		const p = pointer;
		if (!p || event.pointerId !== p.key) return;
		if (lifted === undefined) {
			if (Math.hypot(event.clientX - p.x, event.clientY - p.y) < 5) return;
			lifted = p.id;
			isSuppress = true;
		}
		const x = event.clientX - p.left - p.dx,
			y = event.clientY - p.top - p.dy;
		offset = 'translate3d(' + x + 'px,' + y + 'px,0)';
		const spot = hit(x / p.unit + 0.4, y / p.unit + 0.4);
		if (spot?.row !== target?.row || spot?.index !== target?.index) target = spot;
	}
	function stop() {
		if (pointer?.button.hasPointerCapture(pointer.key))
			pointer.button.releasePointerCapture(pointer.key);
		if (lifted !== undefined) settle(lifted);
		offset = '';
		pointer = undefined;
		lifted = undefined;
		target = undefined;
	}
	function end(event: PointerEvent) {
		if (!pointer || event.pointerId !== pointer.key) return;
		if (target && lifted !== undefined && event.type === 'pointerup') commit(lifted, target);
		stop();
	}
	function act(button: HTMLButtonElement, id: number) {
		const row = locate(board, id).row;
		selected[row] = selected[row] === id ? -1 : id;
		if (prefersReducedMotion.current) return;
		const part = button.querySelector('g')!;
		for (const animation of part.getAnimations()) animation.cancel();
		part.animate(
			[{ transform: 'none' }, { transform: icons[id][5], offset: 0.42 }, { transform: 'none' }],
			{ duration: 450, easing: 'cubic-bezier(.25,.75,.3,1)' },
		);
	}
	function click(e: MouseEvent & { currentTarget: HTMLButtonElement }, id: number) {
		if (isSuppress && e.detail > 0) {
			isSuppress = false;
			return;
		}
		if (lifted === undefined) act(e.currentTarget, id);
	}
	function keys(e: KeyboardEvent, id: number) {
		if (pointer || autoplay) return;
		if (e.key === ' ') {
			e.preventDefault();
			if (e.repeat) return;
			if (lifted === undefined) {
				lifted = id;
				target = locate(board, id);
				message(id, target);
			} else if (target) {
				commit(id, target);
				stop();
			}
			return;
		}
		if (lifted !== id || !target) return;
		if (e.key === 'Enter') {
			e.preventDefault();
			commit(id, target);
			stop();
			return;
		}
		if (!e.key.startsWith('Arrow')) return;
		e.preventDefault();
		let { row, index } = target;
		switch (e.key) {
			case 'ArrowLeft': {
				index--;
				break;
			}
			case 'ArrowRight': {
				index++;
				break;
			}
			case 'ArrowUp': {
				if (row === 2 && index >= columns) index -= columns;
				else row = Math.max(0, row - 1);
				break;
			}
			case 'ArrowDown': {
				if (row === 2) index += columns;
				else row++;
				break;
			}
		}
		const limit = board[row].length - Number(board[row].includes(id));
		target = { row, index: Math.max(0, Math.min(index, row < 2 ? Math.min(7, limit) : limit)) };
		message(id, target);
	}
	function travel(node: HTMLElement, spot: Spot) {
		let prev = spot;
		return {
			update(next: Spot) {
				const a = coords(prev),
					b = coords(next);
				const isWrap =
					next.row === 2 &&
					prev.row === 2 &&
					Math.abs(next.index - prev.index) === 1 &&
					a.y !== b.y;
				prev = next;
				if (!isWrap || prefersReducedMotion.current) return;
				const direction = Math.sign(a.x - b.x);
				node.animate(
					[
						{ transform: position(a), opacity: 1 },
						{
							transform: position({ x: a.x + direction * 0.42, y: a.y }),
							opacity: 0,
							offset: 0.45,
						},
						{
							transform: position({ x: b.x - direction * 0.42, y: b.y }),
							opacity: 0,
							offset: 0.46,
						},
						{ transform: position(b), opacity: 1 },
					],
					{ duration: 320, easing: 'ease-in-out' },
				);
			},
		};
	}
	onMount(() => {
		if (autoplay && !prefersReducedMotion.current) {
			let i = 0;
			const sequence = [
				[14, 0, 2],
				[16, 1, 5],
				[14, 2, 0],
				[16, 2, 2],
			];
			const cycle = () => {
				const [id, row, index] = sequence[i++ % sequence.length];
				preview = id;
				commit(id, { row, index });
			};
			const timer = setInterval(cycle, 1550);
			return () => {
				clearInterval(timer);
				clearTimeout(releaseTimer);
			};
		}
		return clearRelease;
	});
</script>

<svelte:window
	onblur={stop}
	onresize={stop}
	onkeydown={(event) => {
		if (event.key === 'Escape') stop();
	}}
/>
<div class="studio" class:autoplay>
	<span class="sr-only" id={instructions}
		>{tr
			? 'Boşluk ile al veya bırak. Yön tuşlarıyla taşı. Escape ile iptal et. Enter ile oynat.'
			: 'Space picks up or drops. Move with arrow keys. Escape cancels. Enter plays the animation.'}</span
	>
	<div
		class="panel"
		bind:this={panel}
		style:height={(top[2] + reserve * 1.07) * 12.5 + 'cqw'}
		class:dragging={lifted !== undefined}
	>
		{#each [0, 1] as row (row)}
			<div
				aria-hidden="true"
				class="rail"
				class:darkbar={row === 1}
				class:over={target?.row === row}
				style:top={top[row] * 12.5 + 'cqw'}
			>
				{#each Array.from({ length: columns }) as _, index (index)}
					<span
						class:empty={index >= layout[row].length}
						class:landing={target?.row === row && index === layout[row].indexOf(lifted ?? -1)}
					></span>
				{/each}
			</div>
		{/each}
		<div class="divider" aria-hidden="true"></div>
		{#each icons as icon, id (id)}
			{@const spot = slots[id] ?? locate(board, id)}
			{@const isHeld = lifted === id}
			{@const isActive = selected[spot.row] === id}
			<button
				type="button"
				aria-label={text(id) + ' · ' + areas[spot.row]}
				aria-pressed={isActive}
				aria-describedby={instructions}
				aria-keyshortcuts="Space ArrowUp ArrowDown ArrowLeft ArrowRight Escape"
				data-icon={id}
				data-row={spot.row}
				use:travel={spot}
				class:active={isActive}
				class:held={isHeld}
				class:front={moving === id}
				class:demo={preview === id}
				class:darkbar={spot.row === 1}
				class:floating={isHeld && !!offset}
				style:transform={isHeld && offset ? offset : position(coords(spot))}
				style:--pose={icon[4]}
				onpointerdown={(e) => down(e, id)}
				onpointermove={move}
				onpointerup={end}
				onlostpointercapture={end}
				onpointercancel={end}
				oncontextmenu={(e) => e.preventDefault()}
				onclick={(e) => click(e, id)}
				onkeydown={(e) => keys(e, id)}
				onblur={() => {
					if (!pointer && isHeld) stop();
				}}
			>
				<span class="cap">
					<svg
						viewBox="0 0 24 24"
						fill="none"
						stroke="currentColor"
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="1.75"
						aria-hidden="true"
					>
						{#if icon[2]}<path d={icon[2]} />{/if}
						<g><path class="part" d={icon[3]} /></g>
					</svg>
					<i></i>
				</span>
			</button>
		{/each}
	</div>
	<span class="sr-only" role="status">{announcement}</span>
</div>

<style>
	.studio {
		container-type: inline-size;
		width: min(100%, 32rem);
		margin: 2.4rem auto;
		user-select: none;
		-webkit-user-select: none;
		-webkit-touch-callout: none;
	}
	.studio.autoplay {
		width: 90%;
		margin: 0;
	}
	.panel {
		position: relative;
		isolation: isolate;
		transition: height 320ms cubic-bezier(0.2, 0.84, 0.26, 1);
	}
	.rail,
	button {
		--ink: #363534;
		--rim: #cccac6;
		--shade: #eae9e6;
		--glow: #fff;
		--key: #fbfaf8;
		--dim: #241d141c;
		--shadow: #2118042b;
		--well: #cbc8c2;
	}
	.darkbar {
		--ink: #f5f4f0;
		--rim: #121213;
		--shade: #252527;
		--glow: #ffffff25;
		--key: #39393c;
		--dim: #0003;
		--shadow: #0009;
		--well: #111113;
	}
	.rail {
		position: absolute;
		inset-inline: 0;
		height: 12.5cqw;
		display: grid;
		grid-template-columns: repeat(8, 1fr);
		align-items: center;
		justify-items: center;
		border-radius: 4cqw;
		background: linear-gradient(180deg, #faf9f7, #e6e4e0);
		box-shadow:
			0 0 0 1px #b1aba659,
			inset 0 1px 0 #fff,
			0 1px 2px #211a141a,
			0 7px 15px -7px #16100a40,
			0 18px 38px -18px #19151147;
		transition: box-shadow 180ms;
	}
	.rail.darkbar {
		background: linear-gradient(180deg, #323234, #1d1d1f);
		box-shadow:
			0 0 0 1px #101010,
			inset 0 1px 0 #ffffff29,
			0 1px 2px #0003,
			0 8px 18px -8px #0007,
			0 19px 38px -18px #0005;
	}
	.rail.over {
		box-shadow:
			0 0 0 1.5px #58bb9a,
			0 9px 24px -10px #163c3450;
	}
	.rail span {
		width: 10cqw;
		aspect-ratio: 1;
		display: grid;
		place-items: center;
		border-radius: 2.7cqw;
		box-sizing: border-box;
	}
	.rail .empty,
	.rail .landing {
		border: 1px dashed color-mix(in srgb, var(--ink) 24%, transparent);
		background: color-mix(in srgb, var(--ink) 3%, transparent);
	}
	.empty:after,
	.landing:after {
		content: '';
		width: 2.3cqw;
		height: 2.3cqw;
		background:
			linear-gradient(currentColor, currentColor) center/100% 1.4px no-repeat,
			linear-gradient(currentColor, currentColor) center/1.4px 100% no-repeat;
		color: color-mix(in srgb, var(--ink) 37%, transparent);
	}
	.rail .landing {
		border-color: #32b38a;
		background: #51c59d30;
	}
	.divider {
		position: absolute;
		top: 34.8cqw;
		left: 1.25cqw;
		right: 1.25cqw;
		height: 1px;
		background: var(--border);
	}
	button {
		position: absolute;
		left: 0;
		top: 0;
		width: 10cqw;
		height: 10cqw;
		display: block;
		border: none;
		padding: 0;
		background: none;
		touch-action: none;
		border-radius: 2.7cqw;
		transition: transform 320ms cubic-bezier(0.2, 0.84, 0.26, 1);
		-webkit-tap-highlight-color: transparent;
	}
	button::after {
		content: '';
		position: absolute;
		inset: -1cqw;
		border-radius: inherit;
	}
	button[data-row='2'] {
		--ink: var(--fg);
		--key: color-mix(in srgb, var(--fg) 4%, var(--surface));
		--shade: var(--surface);
		--rim: color-mix(in srgb, var(--fg) 10%, var(--surface));
		--glow: color-mix(in srgb, var(--fg) 8%, var(--surface));
		--dim: #0000000a;
		--shadow: #00000020;
	}
	.cap {
		display: grid;
		place-items: center;
		width: 100%;
		height: 100%;
		border-radius: inherit;
		position: relative;
		pointer-events: none;
		color: var(--ink);
		background: linear-gradient(175deg, var(--key), var(--shade));
		box-shadow:
			inset 0 1px 1px var(--glow),
			0 0 0 1px var(--rim),
			0 0.35cqw 0.4cqw var(--dim),
			0 1cqw 1.6cqw -0.9cqw var(--shadow);
		transition:
			transform 215ms cubic-bezier(0.2, 0.8, 0.2, 1.14),
			box-shadow 180ms,
			color 180ms;
	}
	svg {
		width: 48%;
		height: 48%;
		overflow: visible;
	}
	g,
	.part {
		transform-origin: center;
		transform-box: fill-box;
	}
	.part {
		transition: transform 350ms cubic-bezier(0.2, 0.95, 0.27, 1.3);
	}
	[data-icon='23'] .part {
		transform-box: view-box;
	}
	[data-icon='14'] .part {
		transform-origin: 50% 12%;
	}
	i {
		position: absolute;
		right: 11%;
		top: 11%;
		width: 1.15cqw;
		aspect-ratio: 1;
		border-radius: 50%;
		background: #48bd94;
		box-shadow:
			0 0 0 0.3cqw #42ce9c20,
			0 0 1cqw #40d8a890;
		opacity: 0;
		transform: scale(0.4);
		transition:
			opacity 160ms,
			transform 240ms cubic-bezier(0.2, 0.85, 0.28, 1.4);
	}
	.active i {
		opacity: 1;
		transform: scale(1);
	}
	.darkbar i {
		background: #76e5be;
	}
	.front {
		z-index: 2;
	}
	.panel button.held {
		z-index: 4;
	}
	.panel button.floating {
		transition: none;
	}
	.held .cap {
		transform: translateY(-0.8cqw) scale(1.1) rotate(-5deg);
		box-shadow:
			inset 0 1px var(--glow),
			0 0 0 1px var(--rim),
			0 1cqw 2cqw #0002,
			0 2cqw 4cqw #0002;
	}
	button:focus-visible {
		outline: 2px solid #4bb897;
		outline-offset: 3px;
	}
	@media (hover: hover) {
		.panel:not(.dragging) button:hover .part {
			transform: var(--pose);
		}
		.panel:not(.dragging) button:hover .cap {
			transform: translateY(-0.32cqw);
		}
	}
	.panel:not(.dragging) button:active .cap {
		transform: translateY(0.25cqw) scale(0.94);
		transition-duration: 80ms;
	}
	.demo .part,
	button:focus-visible .part {
		transform: var(--pose);
	}
	.autoplay .front .cap {
		animation: lift 440ms ease-out;
	}
	@keyframes lift {
		40% {
			transform: translateY(-2cqw) rotate(-8deg) scale(1.15);
		}
	}
	@media (prefers-reduced-motion: reduce) {
		.panel,
		button,
		.panel button .cap,
		.part,
		i,
		.rail {
			transition: none;
			animation: none;
		}
	}
</style>
