# App icons

These image files are the icons PrankChat shows. To change one, replace the file
with a new image **of the same name**.

| File | Where it appears |
|---|---|
| `camera.svg` | Camera button in the top bar of the main screens |
| `new-chat.svg` | Inside the green new-chat button (shown in white) |
| `chats.svg` | Chats tab at the bottom |
| `updates.svg` | Updates tab |
| `communities.svg` | Communities tab |
| `calls.svg` | Calls tab |

Tips for a new icon:
- Square, with a transparent background.
- SVG works best. A PNG (or JPG) works too, but it needs its real file ending:
  add it as, say, `chats.png`, then change that icon's path in `ICON_FILES`
  near the top of the script in `index.html` to `'icons/chats.png'`.
  Don't rename a PNG to `.svg`; it won't show.
- PNGs should be at least 96 × 96 pixels so they look sharp.
- The icon is shown exactly as drawn, so pick the colour you want
  (the tabs use near-black `#111b21`; the new-chat icon is white on green).
