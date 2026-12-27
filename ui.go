// Package carddesignui:
//
//	carddesignapi.Config{UI: carddesignui.New(carddesignui.Config{Prefix: "/cards", Fonts: []string{"Royal", "serif"}})}
//
// Routes: GET /cards/:id  GET /cards/web/card.js  GET /cards/art/:name
// Custom: Config{CSS: ":root{--lacquer:#1d4f91}", Styles: []string{"/web/fonts.css"}, Texts: map[string]string{"Save": "រក្សាទុក"}}
package carddesignui

import (
	"bytes"
	"crypto/sha256"
	"embed"
	"errors"
	"fmt"
	"html/template"
	"io/fs"
	"net/http"
	"regexp"
	"slices"
	"strings"

	"github.com/gin-gonic/gin"
)

//go:embed web
var web embed.FS

var (
	pageTemplate = template.Must(template.ParseFS(web, "web/page.html"))
	boxText      = regexp.MustCompile(`^<svg[^>]*viewBox="(\S+) (\S+) (\S+) (\S+)"[^>]*>`)
	drawText     = regexp.MustCompile(`<style>.*?</style>`)
	colorText    = regexp.MustCompile(`^[0-9a-fA-F]{6}$`)
)

// Config [Public]: settings of the editor.
type Config struct {
	Prefix string            // "/cards" (default)
	Title  string            // "Card design" (default)
	Scale  float64           // 1 (default), 1.25 is bigger
	CSS    string            // ":root{--lacquer:#1d4f91}"
	Lang   string            // "en" (default)
	Fonts  []string          // {"system-ui", "serif"} (default), names from your Styles
	Styles []string          // {"/web/fonts.css"}, style sheets with @font-face; the page of the card needs them too
	Texts  map[string]string // {"Save": "រក្សាទុក"}, English text -> your text
}

// Module [Public]: the editor and the script that shows a card.
type Module struct {
	config Config
	base   string
}

// New [Public]: creates the editor.
func New(config Config) *Module {
	or := func(value *string, fallback string) {
		if *value == "" {
			*value = fallback
		}
	}
	or(&config.Prefix, "/cards")
	or(&config.Title, "Card design")
	or(&config.Lang, "en")
	if config.Scale == 0 {
		config.Scale = 1
	}
	if len(config.Fonts) == 0 {
		config.Fonts = []string{"system-ui", "serif"}
	}
	if config.Texts == nil {
		config.Texts = map[string]string{}
	}
	return &Module{config: config, base: config.Prefix}
}

// Script [Public]: returns the address of the script with <nz-card>.
func (m *Module) Script() string { return m.base + "/web/card.js?v=" + scriptVersion }

// Assets [Public]: returns the address of the example parts.
func (m *Module) Assets() string { return m.base + "/art/" }

// Mount [Public]: mounts the editor; api is the address of card-design-api, files of file-api.
func (m *Module) Mount(router gin.IRouter, api, files string) error {
	c := m.config
	if !(c.Scale >= 0.5 && c.Scale <= 3) {
		return errors.New("card-design-ui: Scale must be 0.5 to 3")
	}
	group := ""
	if g, ok := router.(interface{ BasePath() string }); ok {
		group = strings.TrimRight(g.BasePath(), "/")
	}
	m.base = group + c.Prefix
	pictures, err := fs.Glob(web, "web/art/*.svg")
	if err != nil {
		return fmt.Errorf("card-design-ui: %w", err)
	}
	art := make([]string, len(pictures))
	for i, name := range pictures {
		art[i] = strings.TrimPrefix(name, "web/art/")
		data, err := web.ReadFile(name)
		if err != nil {
			return fmt.Errorf("card-design-ui: %w", err)
		}
		router.GET(c.Prefix+"/art/"+art[i], func(g *gin.Context) { sendArt(g, data) })
	}
	var page bytes.Buffer
	if err := pageTemplate.Execute(&page, map[string]any{"Config": c, "CSS": template.CSS(c.CSS), "Base": m.base,
		"Settings": map[string]any{"api": group + api, "files": group + files, "art": art, "assets": m.Assets(), "fonts": c.Fonts, "lang": c.Lang, "texts": c.Texts}}); err != nil {
		return fmt.Errorf("card-design-ui: %w", err)
	}
	router.GET(c.Prefix+"/:id", func(g *gin.Context) {
		// The editor shows own code while you write it, so scripts in its closed frame must run.
		g.Header("Content-Security-Policy", "base-uri 'self'; object-src 'none'; frame-ancestors 'self'")
		g.Data(http.StatusOK, "text/html; charset=utf-8", page.Bytes())
	})
	for name, kind := range map[string]string{"design.css": "text/css; charset=utf-8", "design.js": "text/javascript; charset=utf-8", "card.js": "text/javascript; charset=utf-8"} {
		data, err := web.ReadFile("web/" + name)
		if err != nil {
			return fmt.Errorf("card-design-ui: %w", err)
		}
		router.GET(c.Prefix+"/web/"+name, func(g *gin.Context) {
			g.Header("Cache-Control", "no-cache")
			if name == "card.js" && g.Query("v") == scriptVersion {
				g.Header("Cache-Control", "public, max-age=31536000, immutable")
			}
			g.Header("X-Content-Type-Options", "nosniff")
			g.Data(http.StatusOK, kind, data)
		})
	}
	return nil
}

// scriptVersion [Private]: changes with card.js, so a browser keeps the file until then.
var scriptVersion = func() string {
	data, _ := web.ReadFile("web/card.js")
	return fmt.Sprintf("%x", sha256.Sum256(data))[:12]
}()

// gold [Private]: metal for ?c=gold, ?c=shine moves it.
const gold = `<defs><linearGradient id="nz-gold" gradientUnits="userSpaceOnUse" spreadMethod="repeat" x1="%[1]s" y1="%[2]s" x2="%[3]s" y2="%[4]s"><stop stop-color="#a8741a"/><stop offset=".2" stop-color="#f4dc8b"/><stop offset=".4" stop-color="#c8962f"/><stop offset=".55" stop-color="#fff1b8"/><stop offset=".72" stop-color="#b9842a"/><stop offset=".88" stop-color="#eccb72"/><stop offset="1" stop-color="#a8741a"/>%[5]s</linearGradient></defs>`

// sendArt [Private]: sends a part of the library in the color of ?c=aa3300, ?c=gold or ?c=shine.
func sendArt(g *gin.Context, picture []byte) {
	color := g.Query("c")
	still := g.Request.URL.Query().Has("still")
	if still && bytes.Contains(picture, []byte("stroke-dashoffset")) {
		picture = drawText.ReplaceAll(picture, nil)
	} else if still {
		picture = bytes.Replace(picture, []byte("</style>"), []byte("*{animation-play-state:paused!important}</style>"), 1)
	}
	if box := boxText.FindSubmatchIndex(picture); box != nil && (color == "gold" || color == "shine") {
		part := func(n int) string { return string(picture[box[2*n]:box[2*n+1]]) }
		move := ""
		if color == "shine" && !still {
			move = `<animateTransform attributeName="gradientTransform" type="translate" values="0 0;` + part(3) + " " + part(3) + ";" + part(3) + " " + part(3) + `" keyTimes="0;.4;1" dur="6s" repeatCount="indefinite"/>`
		}
		// Both sides of the line are as long as the width, so the moving metal has no seam.
		metal := fmt.Sprintf(gold, "0", "0", part(3), part(3), move)
		picture = slices.Concat(picture[:box[1]], []byte(metal), picture[box[1]:])
		g.Header("Cache-Control", "public, max-age=86400")
		g.Header("Content-Security-Policy", "default-src 'none'; style-src 'unsafe-inline'; sandbox")
		g.Data(http.StatusOK, "image/svg+xml", bytes.ReplaceAll(picture, []byte("currentColor"), []byte("url(#nz-gold)")))
		return
	}
	if !colorText.MatchString(color) {
		color = "c8321f"
	}
	g.Header("Cache-Control", "public, max-age=86400")
	g.Header("Content-Security-Policy", "default-src 'none'; style-src 'unsafe-inline'; sandbox")
	g.Data(http.StatusOK, "image/svg+xml", bytes.ReplaceAll(picture, []byte("currentColor"), []byte("#"+color)))
}
