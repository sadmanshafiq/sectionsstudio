# SECTION§TUDIO

A playful 3D prints storefront built with a Go backend (`net/http`) and a React + Vite frontend.

## Quick Start

### Option A — Dev mode (Hot reload + Mock Checkout)
```bash
# Terminal 1: Go backend (Mock Checkout by default)
cd backend
go run .

# Terminal 2: React frontend
cd frontend
npm install
npm run dev
```
Open `http://localhost:5173`.

### Option B — Test real Stripe Checkout
```bash
cd backend
STRIPE_SECRET_KEY=sk_test_your_key_here go run .
```

### Option C — Single Go server on `:8080`
```bash
cd frontend && npm run build
cd ../backend && go run .
```
Open `http://localhost:8080`.
