package carddesignui

import (
	"encoding/xml"
	"io"
	"net/http/httptest"
	"strings"
	"testing"

	"github.com/gin-gonic/gin"
)

func TestPages(t *testing.T) {
	gin.SetMode(gin.TestMode)
	r := gin.New()
	m := New(Config{Title: "<b>Sok", Styles: []string{"/web/fonts.css"}, Texts: map[string]string{"Save": "</script>"}})
	if err := m.Mount(r.Group("/x"), "/api/cards", "/api/files"); err != nil {
		t.Fatal(err)
	}
	get := func(path string) string {
		w := httptest.NewRecorder()
		r.ServeHTTP(w, httptest.NewRequest("GET", path, nil))
		if w.Code != 200 {
			t.Error(path, w.Code)
		}
		return w.Body.String()
	}
	if page := get("/x/cards/abc"); !strings.Contains(page, `"/x/api/cards"`) || !strings.Contains(page, `"/x/cards/art/"`) || !strings.Contains(page, "lotus.svg") || strings.Contains(page, "<b>Sok") || strings.Contains(page, `"</script>`) {
		t.Error(page)
	}
	if !strings.Contains(get(m.Script()), "nz-card") || !strings.Contains(get("/x/cards/web/design.js"), "import") || !strings.Contains(get("/x/cards/web/design.css"), ":root") {
		t.Error("files")
	}
	if art := get(m.Assets() + "lotus.svg?c=00aa11"); !strings.Contains(art, "#00aa11") || strings.Contains(art, "currentColor") {
		t.Error(art)
	}
	if art := get(m.Assets() + `lotus.svg?c="><script>`); strings.Contains(art, "script") || !strings.Contains(art, "#c8321f") {
		t.Error(art)
	}
	if text := get(m.Assets() + "frame-arch.svg?c=gold&still"); strings.Contains(text, "<style>") || !strings.Contains(text, "nz-gold") {
		t.Error("still art: ", text[:300])
	}
	if text := get(m.Assets() + "rays.svg?c=shine&still"); !strings.Contains(text, "paused") || strings.Contains(text, "animateTransform") {
		t.Error("still art moves: ", text[:300])
	}
	if !strings.Contains(m.Script(), "card.js?v=") || !strings.Contains(get(m.Script()), "nz-card") {
		t.Error(m.Script())
	}
	for _, art := range []string{"frame-royal.svg?c=gold", "rays.svg?c=shine"} {
		if text := get(m.Assets() + art); !strings.Contains(text, "nz-gold") || strings.Contains(text, "currentColor") || strings.Contains(text, "%!") || strings.Contains(text, "animateTransform") != strings.Contains(art, "shine") || xml.Unmarshal([]byte(text), new(struct{})) != nil {
			t.Error(text[:600])
		}
	}
	d := xml.NewDecoder(strings.NewReader(get(m.Assets() + "frame.svg")))
	for {
		if _, err := d.Token(); err == io.EOF {
			break
		} else if err != nil {
			t.Fatal(err)
		}
	}
	if New(Config{Scale: 9}).Mount(gin.New(), "", "") == nil {
		t.Error("Scale")
	}
}
