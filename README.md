<p align="center">
  <img src="assets/moonbloom.svg" alt="Moonbloom" width="80" />
</p>

<h2 align="center">Moonbloom for <a href="https://obsidian.md">Obsidian</a></h2>

<p align="center">Soft colors for everyday work.</p>

Moonbloom brings together two palettes: light Misty Dawn and dark Cozy Night.

![Moonbloom light and dark palettes](assets/screenshot-hq.png)

## Usage

In Obsidian, open **Settings → Appearance → Themes**, find Moonbloom in the theme browser, click **Install**, then select it.

To switch palettes automatically, set the base color scheme to **Adapt to system**. You can also choose **Light** or **Dark**.

### Misty Dawn

![Moonbloom Misty Dawn light palette](assets/misty-dawn.webp)

### Cozy Night

![Moonbloom Cozy Night dark palette](assets/cozy-night.webp)

## Development

To copy the built theme files to a local Obsidian vault, create `.env` from `.env.example` and set `OBSIDIAN_THEME_DIR` to the vault's theme folder. Then run:

```sh
pnpm sync
```

The sync command copies `theme.css` and `manifest.json` to that folder. `.env` is local and is not committed.
