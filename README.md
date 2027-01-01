# Icon Workbench

Arrange 30 animated SVG icons across two toolbars and a shared tray. Hover to preview each movement or press to play it. Drag from any row to insert, reorder or swap. Dropping outside cancels the move.

## Keyboard

Tab to an icon. Press Space to pick it up, use the arrow keys to move it and press Space again to drop. Escape cancels. Enter activates an icon.

## Local development

Use Node.js 22.18+ and npm.

```sh
npm ci
npm run dev
```

Append `?lang=tr` for Turkish. The interface follows the system color scheme and reduced motion preference.

Run `npm test` to check placement rules and `npm run build` to generate a static build in `dist/`.
