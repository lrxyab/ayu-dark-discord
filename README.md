# Ayu Dark for Discord

Ayu Dark colorscheme for pisscord 

Based off [Catppuccin's Discord theme](https://github.com/catppuccin/discord)
Using [neovim-ayu](https://github.com/Shatur/neovim-ayu) 

- Only Dark theme for now. No light variant
- Rainbow thread colors use the six Ayu hues (`red`, `peach`, `yellow`, `green`,
  `blue`, `mauve`). Disable them with:

  ```css
  :root {
    --ayu-rainbow-thread-disabled: ;
  }
  ```

## Preview

![image](./assets/scrot.png)

## Install

### Vesktop / Equicord / Vencord (themes folder)

Copy `dist/ayu-dark.theme.css` into your client's themes folder:

```sh
cp dist/ayu-dark.theme.css ~/.config/vesktop/themes/
```

Then enable **Ayu Dark** in Settings -> Themes (Vesktop) or Settings -> Themes -> Local Themes (Vencord).

### BetterDiscord

Copy the same file into your BetterDiscord `themes` folder and enable it in
Settings → Themes.

### QuickCSS / Custom CSS

```css
@import url("file:///home/you/.config/vesktop/themes/ayu-dark.theme.css");
```

### Online Theme (Vesktop)
```css
https://raw.githubusercontent.com/lrxyab/ayu-dark-discord/refs/heads/main/dist/ayu-dark.theme.css
````

## Build

```sh
npm install     # optional, provides Dart Sass locally
npm run build   # or: npx sass --no-source-map src/ayu-dark.theme.scss dist/ayu-dark.theme.css
```

Output: `dist/ayu-dark.theme.css`.

## Credits

- [catppuccin/discord](https://github.com/catppuccin/discord) — original theme (MIT).
- [Shatur/neovim-ayu](https://github.com/Shatur/neovim-ayu) — palette source.
- [ayu-theme](https://github.com/ayu-theme) — the Ayu color scheme by dempfi.

## License

MIT. See [LICENSE](./LICENSE).
