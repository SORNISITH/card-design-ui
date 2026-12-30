# card-design-ui: Editor for card-design-api

**[Example](https://sornisith.github.io/example/card-design-ui)**

A card editor made for phones first: one finger moves a piece, two fingers resize and turn it, a second tap on a text writes in place. Cards have photo frames, gold, moving colors and up to 10 pages that guests scroll down. Designers upload parts from Illustrator and give them to all users or only to premium users.

![Editor](screenshot.png)

## Configuration

```go
carddesignapi.Config{UI: carddesignui.New(carddesignui.Config{Prefix: "/cards", Fonts: []string{"Royal", "serif"}, Styles: []string{"/web/fonts.css"}})}
```

### Config

| Field | Type | Default |
| --- | --- | --- |
| `Prefix` | `string` | `"/cards"` |
| `Title` | `string` | `"Card design"` |
| `Scale` | `float64` | `1` |
| `CSS` | `string` | none |
| `Lang` | `string` | `"en"` |
| `Fonts` | `[]string` | `"system-ui"`, `"serif"` |
| `Styles` | `[]string` | none; style sheets with `@font-face`, also needed on the page of the card |
| `Texts` | `map[string]string` | English |

## Custom

```go
carddesignui.Config{CSS: ":root{--lacquer:#1d4f91;--tissue:#dde6f0}", Texts: map[string]string{"Save": "រក្សាទុក"}} // all texts: web/page.html, web/design.js
```

```html
<!-- cards.Show writes this; with "wait" the motion starts after play() -->
<nz-card wait style="height:100svh"></nz-card>
<script type="module" src="/web/play.js"></script>
```

```js
document.querySelector('nz-card').play() // play.js
```

## Theme

Colors, font, gap, corners, borders and shadows come from [theme-ui](https://github.com/SORNISITH/theme-ui). Without it: the default look, light or dark.

```go
themeui.New(themeui.Config{Router: router, Theme: themeui.Nord}).Init() // all UI modules
carddesignui.Config{CSS: themeui.Dracula.CSS()}   // only this one
```

## API

- `carddesignui.New(config Config) *Module`
- `(m *Module) Mount(router gin.IRouter, api, files string) error`: called by `card-design-api`
- `(m *Module) Script() string`, `(m *Module) Assets() string`

## Endpoints

| Method | Path | Returns |
| --- | --- | --- |
| `GET` | `/cards/:id` | the editor |
| `GET` | `/cards/web/card.js` | script with `<nz-card>` |
| `GET` | `/cards/art/lotus.svg?c=aa3300` | part of the library in this color; `?c=gold`, `?c=shine` = moving gold, `&still` = line art without drawing itself |

## Editor

| Tool | Does |
| --- | --- |
| Background | color, fade, glow, moving colors, gold, own photo or video; "Apply to all pages" copies all of it |
| Text | write on the card, gold letters, names that fill in by themselves |
| Photo | empty frames, own photos; soft, circle, arch, leaf, heart, diamond, with a gold or colored rim |
| Crop | tap a photo in a frame again: pull it, two fingers or the wheel make it bigger |
| Music | one MP3 for the card, repeats; videos can keep their own sound |
| Drag and drop | files of the computer, art, frames and own photos; a photo on a frame goes into the frame |
| Keys | `Ctrl+C` `Ctrl+V` (also pictures of other programs), `Ctrl+D`, `Ctrl+Z`, arrows, `Delete` |
| Art | one list: templates, own parts, library; a tap puts a piece on the card, the list stays open |
| Grid | pieces snap to a grid; without it they snap to the middle, the edges and other pieces |
| `+` under the card | next page; tap an open page to copy, move or delete it |

| Library | Files in `web/art` |
| --- | --- |
| Frames | `frame` `frame-royal` `frame-arch` `frame-double` `frame-flowers` |
| Flowers | `lotus` `jasmine` `rose` `branch` `wreath` |
| Ornaments | `mandala` `divider` `divider-leaves` `ribbon` `crown` `temple` `lanterns` |
| Moving | `gold-dust` `petals` `confetti` `stars` `fireworks` `rays` `hearts` |
| Party | `balloons` `cake` `rings` |

- Own art: "Art", "Fill the shelf" (designers), SVG, PNG, WebP, GIF or video.
- Uploads go to `file-api`: `fileapi.Disk{}` or `fileapi.S3FromEnv()`. Positions are saved by `card-design-api` in the database.

## Parts from Illustrator

| Step | Do |
| --- | --- |
| Artboard | 1080 x 1920 px, or another 9:16 size |
| Text | Type > Create Outlines, fonts are not in the file |
| Export | File > Export > Export As > SVG, Images: Embed; not "Preserve Illustrator Editing Capabilities" |
| Many parts | choose all files at once; with "Use Artboards" each part keeps its place |
| One file | upload it, then "Ungroup": every layer becomes a piece |

## Limits

- Cards are 9:16. On longer phones a background or a piece with "Full page" fills the rest.
- Videos and music repeat. Browsers start sound only after a tap; guests get a button to stop it.
- Music needs `audio/mpeg` in `fileapi.Config{Types: ...}`.
- Photos are made smaller on the phone before the upload: 1800 px at most. GIF, SVG and video stay as they are, keep them small.
- Moving art and moving gold use the most battery: one moving art on a page is enough.
- "Ungroup": 60 pieces at most; put small shapes into layers first.
