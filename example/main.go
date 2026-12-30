// Demo of card-design-ui: go run ./example, then open http://127.0.0.1:8128
package main

import (
	_ "embed"
	"html/template"
	"log"
	"net/http"
	"sync"
	"time"

	carddesignui "github.com/SORNISITH/card-design-ui"
	themeui "github.com/SORNISITH/theme-ui"
	"github.com/gin-gonic/gin"
)

//go:embed index.html
var pageText string

var page = template.Must(template.New("page").Parse(pageText))

// check [Private]: stops the demo on a setup error.
func check(err error) {
	if err != nil {
		log.Fatal(err)
	}
}

func main() {
	var mu sync.Mutex
	card := gin.H{
		"id": "demo", "version": 1, "code": "", "saved_at": time.Now(),
		"design": gin.H{
			"color": "#fdf8f0",
			"layers": []gin.H{
				{"kind": "text", "text": "Dear {guest}", "x": 10, "y": 25, "w": 80, "size": 6, "color": "#6e1836"},
				{"kind": "text", "text": "{names}", "x": 10, "y": 45, "w": 80, "size": 9, "color": "#222222"},
			},
		},
	}

	r := gin.New()
	check(themeui.New(themeui.Config{Router: r, Pick: func(c *gin.Context) themeui.Theme {
		name, _ := c.Cookie("theme")
		theme, _ := themeui.Find(name)
		return theme
	}}).Init())
	r.GET("/", func(c *gin.Context) {
		if name, set := c.GetQuery("theme"); set {
			if theme, ok := themeui.Find(name); ok {
				c.SetCookie("theme", theme.Name, 0, "/", "", false, true)
			} else {
				c.SetCookie("theme", "", -1, "/", "", false, true)
			}
			c.Redirect(http.StatusSeeOther, "/")
			return
		}
		name, _ := c.Cookie("theme")
		theme, _ := themeui.Find(name)
		c.Header("Content-Type", "text/html; charset=utf-8")
		if err := page.Execute(c.Writer, gin.H{"Themes": themeui.Themes, "Theme": theme}); err != nil {
			log.Print(err)
		}
	})

	api := r.Group("/api/cards")
	api.GET("/:id", func(c *gin.Context) {
		mu.Lock()
		defer mu.Unlock()
		c.JSON(http.StatusOK, gin.H{
			"card": card, "designer": true, "premium": true, "back": "/",
			"values": gin.H{"names": "Dara & Sophea", "guest": "Aunt Bopha"},
		})
	})
	api.PUT("/:id", func(c *gin.Context) {
		var in map[string]any
		_ = c.ShouldBindJSON(&in)
		mu.Lock()
		defer mu.Unlock()
		v := card["version"].(int) + 1
		card["version"] = v
		if d, ok := in["design"]; ok {
			card["design"] = d
		}
		if code, ok := in["code"]; ok {
			card["code"] = code
		}
		card["saved_at"] = time.Now()
		c.JSON(http.StatusOK, card)
	})
	api.GET("/:id/shelf", func(c *gin.Context) { c.JSON(http.StatusOK, []any{}) })
	api.GET("/:id/versions", func(c *gin.Context) { c.JSON(http.StatusOK, []gin.H{card}) })

	check(carddesignui.New(carddesignui.Config{Prefix: "/cards"}).Mount(r, "/api/cards", "/api/files"))
	check(r.Run("127.0.0.1:8128"))
}
