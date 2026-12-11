# ElectroMart — AI-Assisted Electronic Component Marketplace

ElectroMart is an AI-assisted marketplace connecting electronics buyers (students, hobbyists, repair labs, startups) with verified component sellers. It combines a **React + Vite marketplace web app** with a **FastAPI + Hugging Face CLIP vision AI detector** for zero-shot component recognition, pinout inspection, and on-demand seller quoting.

---

## Repository Structure

```text
elctromart-/
├── frontend/                   # React + Vite Buyer/Seller marketplace & AI UI
│   ├── src/
│   │   ├── components/         # Navbar, Sidebar, ProductCard, AiResultPanel, Forms
│   │   ├── context/            # AuthContext & ToastContext
│   │   ├── pages/
│   │   │   ├── public/         # Home, ExploreCatalog, AiIdentifier, Login, Register
│   │   │   ├── buyer/          # Dashboard, Find & AI Scan, Results, Requests, Notifications
│   │   │   └── seller/         # Dashboard, Add Component (AI-assisted), Inventory, Quotes
│   │   ├── services/           # aiService, searchService, productService, requestService, mockDb
│   │   └── styles/             # Modern responsive design system (global.css)
│   └── vite.config.js          # Proxies /ai-api -> http://127.0.0.1:8001/api
│
└── backend/                    # FastAPI + CLIP AI Component & Sensor Identifier
    ├── app.py                  # FastAPI server (/api/health, /api/catalog, /api/identify)
    ├── detector.py             # CLIP zero-shot classifier + non-electronic rejection gate
    ├── catalog.py              # 40+ electronic components, sensors, MCUs & pinout specs
    ├── static/index.html       # Standalone AI test UI served at http://127.0.0.1:8001/
    └── requirements.txt
```

---

## Quick Start

### 1. Start the Frontend (`http://localhost:5173`)
```bash
cd frontend
npm install
npm run dev
```
The frontend works immediately out of the box using built-in demo marketplace inventory (`localStorage` backed).

**1-Click Demo Accounts** (or log in manually):
- **Buyer**: `buyer@demo.com` / `demo123`
- **Seller**: `seller@demo.com` / `demo123`

### 2. Start the AI Vision Backend (`http://127.0.0.1:8001`)
```bash
cd backend
pip install -r requirements.txt
python -m uvicorn app:app --host 127.0.0.1 --port 8001
```
Once running, the React frontend automatically detects the live CLIP backend (indicated by the green **AI Vision Ready** pill in the top navbar) and routes photo identification and seller AI auto-fill requests to `http://127.0.0.1:8001/api/identify`.

> **Graceful Offline Fallback**: If the Python CLIP server is not started yet, the frontend remains fully usable and falls back to smart local filename/catalog matching with a clear status notice.

---

## Key Features

- **CLIP AI Photo Identification**: Upload any component photo on `/identify` or `/buyer/search` to identify sensors, microcontrollers, drivers, displays, and discrete parts, inspect pinout/specs, and filter out non-electronic uploads.
- **Public Catalog & Search**: Browse live component listings, filter by category or stock availability, and sort by price on `/explore`.
- **On-Demand Request & Quote Workflow**: Buyers post unmet component needs (with duplicate/existing-stock hints), sellers get notified and submit unit prices & delivery estimates, and buyers compare and accept the best quote.
- **AI-Assisted Seller Listings**: Sellers can upload a product photo when adding inventory and click **Auto-fill details with AI** to populate name, category, and pinouts automatically.
