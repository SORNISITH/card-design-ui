// Package carddesignui:
//
//	carddesignapi.Config{UI: carddesignui.New(carddesignui.Config{Prefix: "/cards", Fonts: []string{"Royal", "serif"}})}
//
// Routes: GET /cards/:id  GET /cards/web/card.js  GET /cards/art/:name
// Custom: Config{CSS: ":root{--lacquer:#1d4f91}", Styles: []string{"/web/fonts.css"}, Texts: map[string]string{"Save": "រក្សាទុក"}}
package carddesignui

import (
	"bytes"
	"embed"
	"errors"
	"fmt"
	"html/template"
	"io/fs"
	"net/http"
	"regexp"
	"strings"

	"github.com/gin-gonic/gin"
)

//go:embed web
var web embed.FS

var (
	pageTemplate = template.Must(template.ParseFS(web, "web/page.html"))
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
func (m *Module) Script() string { return m.base + "/web/card.js" }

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
	router.GET(c.Prefix+"/:id", func(g *gin.Context) { g.Data(http.StatusOK, "text/html; charset=utf-8", page.Bytes()) })
	for name, kind := range map[string]string{"design.css": "text/css; charset=utf-8", "design.js": "text/javascript; charset=utf-8", "card.js": "text/javascript; charset=utf-8"} {
		data, err := web.ReadFile("web/" + name)
		if err != nil {
			return fmt.Errorf("card-design-ui: %w", err)
		}
		router.GET(c.Prefix+"/web/"+name, func(g *gin.Context) {
			g.Header("Cache-Control", "no-cache")
			g.Header("X-Content-Type-Options", "nosniff")
			g.Data(http.StatusOK, kind, data)
		})
	}
	return nil
}

// sendArt [Private]: sends an example part in the color of ?c=aa3300.
func sendArt(g *gin.Context, picture []byte) {
	color := g.Query("c")
	if !colorText.MatchString(color) {
		color = "c8321f"
	}
	g.Header("Cache-Control", "public, max-age=86400")
	g.Header("Content-Security-Policy", "default-src 'none'; style-src 'unsafe-inline'; sandbox")
	g.Data(http.StatusOK, "image/svg+xml", bytes.ReplaceAll(picture, []byte("currentColor"), []byte("#"+color)))
}
