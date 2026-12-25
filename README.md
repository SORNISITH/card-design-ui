# card-design-ui: Editor for card-design-api

People move, turn and resize the pieces of a card with one finger or the mouse. Pieces are texts, pictures, SVG drawings and videos, each with its own motion. Designers upload parts from Illustrator and give them to all users or only to premium users.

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
<script type="module">document.querySelector('nz-card').play()</script>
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
| `GET` | `/cards/art/lotus.svg?c=aa3300` | example part in this color: `balloons` `confetti` `frame` `hearts` `lanterns` `lotus` `petals` `rings` |

## Parts from Illustrator

| Step | Do |
| --- | --- |
| Artboard | 1080 x 1920 px, or another 9:16 size |
| Text | Type > Create Outlines, fonts are not in the file |
| Export | File > Export > Export As > SVG, Images: Embed; not "Preserve Illustrator Editing Capabilities" |
| Many parts | choose all files at once; with "Use Artboards" each part keeps its place |
| One file | upload it, then "Take apart": every layer becomes a piece |

## Limits

- Cards are 9:16. On longer phones a piece with "Covers the whole screen" fills the rest.
- Videos have no sound and repeat.
- "Take apart": 60 pieces at most; put small shapes into layers first.
