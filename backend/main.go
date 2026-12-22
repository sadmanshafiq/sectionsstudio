package main

import (
	"encoding/json"
	"log"
	"net/http"
	"os"
	"path/filepath"
)

type Product struct {
	ID          string `json:"id"`
	Name        string `json:"name"`
	PriceCents  int    `json:"priceCents"`
	Material    string `json:"material"`
	Description string `json:"description"`
	Tag         string `json:"tag"`
}

type WorkEntry struct {
	ID       string   `json:"id"`
	Title    string   `json:"title"`
	Filament string   `json:"filament"`
	Duration string   `json:"duration"`
	Summary  string   `json:"summary"`
	Steps    []string `json:"steps"`
}

var products = []Product{
	{ID: "chip-board", Name: "Tactile Task Board", PriceCents: 4500, Material: "Matte PLA + PETG", Description: "Sliding poker-chip task tracker printed in modular snap-fit rails.", Tag: "Desk"},
	{ID: "grid-tray", Name: "Custom Grid Tray", PriceCents: 2800, Material: "Forest Green PLA", Description: "Precision-fitted desk organizer with 0.6mm clearance cutouts.", Tag: "Storage"},
	{ID: "cable-clip", Name: "Autumn Leaf Clips", PriceCents: 1600, Material: "Terracotta PLA", Description: "Set of 4 sculptural cable guides inspired by Melbourne autumn foliage.", Tag: "Utility"},
	{ID: "lamp-shade", Name: "Ribbed Diffuser", PriceCents: 6200, Material: "Translucent PETG", Description: "Vase-mode spiral shade tuned for warm evening light.", Tag: "Lighting"},
	{ID: "planter-01", Name: "Fluted Mini Planter", PriceCents: 3400, Material: "Recycled PLA", Description: "Self-draining succulent pot with matching checkered saucer.", Tag: "Home"},
	{ID: "stand-01", Name: "Tilted Camera Stand", PriceCents: 3900, Material: "Carbon PETG", Description: "Low-profile display cradle with soft-edge ribs.", Tag: "Studio"},
}

var works = []WorkEntry{
	{
		ID:       "w-01",
		Title:    "Dialing In Transparent PETG Panels",
		Filament: "Clear PETG @ 245°C",
		Duration: "6 iterations",
		Summary:  "How we tuned flow rate, slow outer walls, and zero cooling to turn cloudy PETG into glass-like inserts.",
		Steps: []string{
			"Dry filament at 65°C for 6 hours before slicing.",
			"Set aligned rectilinear infill at 100% with 0.1mm layer height.",
			"Drop print speed to 20 mm/s and disable part cooling fan.",
		},
	},
	{
		ID:       "w-02",
		Title:    "Zero-Support Snap Fit Tolerances",
		Filament: "Matte PLA @ 210°C",
		Duration: "4 prototypes",
		Summary:  "Testing 0.15mm to 0.35mm clearances across rails so parts slide smoothly straight off the build plate.",
		Steps: []string{
			"Print a 5-slot tolerance gauge before committing to the full frame.",
			"Chamfer bottom edges by 0.4mm to cancel out elephant's foot.",
			"Orient sliding layers parallel to the direction of travel.",
		},
	},
}

func writeJSON(w http.ResponseWriter, status int, v any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(status)
	_ = json.NewEncoder(w).Encode(v)
}

func main() {
	payments := NewPaymentProvider()
	mux := http.NewServeMux()

	mux.HandleFunc("GET /api/products", func(w http.ResponseWriter, r *http.Request) {
		writeJSON(w, http.StatusOK, products)
	})

	mux.HandleFunc("GET /api/works", func(w http.ResponseWriter, r *http.Request) {
		writeJSON(w, http.StatusOK, works)
	})

	mux.HandleFunc("POST /api/checkout", func(w http.ResponseWriter, r *http.Request) {
		var req struct {
			Items  []CartItem `json:"items"`
			Origin string     `json:"origin"`
		}
		if err := json.NewDecoder(r.Body).Decode(&req); err != nil || len(req.Items) == 0 {
			writeJSON(w, http.StatusBadRequest, map[string]string{"error": "cart is empty or invalid"})
			return
		}

		byID := make(map[string]Product, len(products))
		for _, p := range products {
			byID[p.ID] = p
		}

		var lines []CheckoutLine
		for _, item := range req.Items {
			p, ok := byID[item.ProductID]
			if !ok || item.Quantity <= 0 {
				continue
			}
			lines = append(lines, CheckoutLine{Product: p, Quantity: item.Quantity})
		}
		if len(lines) == 0 {
			writeJSON(w, http.StatusBadRequest, map[string]string{"error": "no valid products in cart"})
			return
		}

		origin := req.Origin
		if origin == "" {
			origin = "http://localhost:5173"
		}

		resp, err := payments.CreateCheckout(lines, origin)
		if err != nil {
			writeJSON(w, http.StatusBadGateway, map[string]string{"error": err.Error()})
			return
		}
		writeJSON(w, http.StatusOK, resp)
	})

	// Serve built React app if ../frontend/dist exists (single-binary local test mode)
	distDir := filepath.Join("..", "frontend", "dist")
	if _, err := os.Stat(distDir); err == nil {
		fs := http.FileServer(http.Dir(distDir))
		mux.HandleFunc("/", func(w http.ResponseWriter, r *http.Request) {
			path := filepath.Join(distDir, r.URL.Path)
			if _, err := os.Stat(path); os.IsNotExist(err) {
				http.ServeFile(w, r, filepath.Join(distDir, "index.html"))
				return
			}
			fs.ServeHTTP(w, r)
		})
	}

	addr := ":8080"
	log.Printf("SECTION§TUDIO server running on http://localhost%s", addr)
	log.Fatal(http.ListenAndServe(addr, mux))
}
