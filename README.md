# React Snippets

Sheets of bite-size React components, shown in an Instagram-sized frame so
they can be screen recorded. Local only, never deployed.

```
yarn
yarn dev
```

## Recording

Open a sheet. A fake cursor moves across each cell and presses each button
on a loop, so you don't need to touch the mouse.

| Key | Action                                  |
| --- | --------------------------------------- |
| A   | Turn autoplay on or off                 |
| F   | Switch format: 4:5 (1080×1350) or 1:1   |
| H   | Hide the toolbar (press again to show)  |
| R   | Restart the sheet from its first state  |

The frame is drawn at full Instagram size and scaled down to fit the window.
Make the window as big as you can before you record.

## Layout

```
src/
  sheets/
    index.js              list of sheets (one route each)
    buttons-1/
      index.js            title, theme, grid columns, list of snippets
      PressDown/
        PressDown.jsx     the component
        PressDown.css     its styles, all under .press-down
  studio/                 the frame, the sheet layout and autoplay
  brand.js                the handle shown on every sheet
```

Each snippet folder works on its own: copy the `.jsx` and `.css` into any
project. Its CSS sits under one class named after the component, and its
colours are set as custom properties on that class.

## Add a snippet

1. Make a folder in the sheet, e.g. `buttons-1/Wiggle/` with `Wiggle.jsx` and
   `Wiggle.css`.
2. Add it to `items` in the sheet's `index.js`:
   `{ label: "Wiggle", component: Wiggle }`.

For the fake cursor to show hover and press states, style the attributes it
sets next to the real ones:

```css
.wiggle-btn:is(:hover, [data-hover]) { ... }
.wiggle-btn:is(:active, [data-press]) { ... }
```

Click, pointer and mouse handlers fire as normal. The cursor aims at the
first `button` in the cell, or at an element with `data-demo-target`. Set
`hold: 1300` on an item to keep the button pressed for longer, or
`wander: true` to move the cursor around the button before it clicks
(useful when the effect follows the pointer), or `demo: false` to leave it
out of autoplay.

## Add a sheet

1. Copy `src/sheets/buttons-1` to a new folder and change its `index.js`
   (slug, title, theme, columns and items).
2. Add it to `src/sheets/index.js`.

A sheet can reuse another sheet's snippets by importing them, as
`buttons-2` does with `buttons-1`. For denser grids, set `snippetScale`
(e.g. `0.78`) to draw every snippet smaller.
