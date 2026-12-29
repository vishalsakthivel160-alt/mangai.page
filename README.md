# Mangai Pitchai Portfolio — HTML + React (JS) + Node.js

Editorial portfolio built with **HTML**, **React (JavaScript)**, **Vite**, and **Node.js (Express)**.

## Project Structure

- `index.html` — HTML entry point for the React app
- `src/` — React components, styles (`styles.css`), and bundled fallback data (`portfolioData.json`)
  - `src/App.jsx` — Main application shell, API hydration, scroll-spy, modal & drawer state
  - `src/components/Sidebar.jsx` — Sticky left sidebar with collapsible sub-headings (**Job History**, **Education**, **Publications**) and **Open CV / Download CV (PDF)**
  - `src/components/MobileHeader.jsx` — Responsive mobile header & slide-out navigation drawer
  - `src/components/PortfolioSection.jsx` — Section renderer with React lightbox delegation
  - `src/components/ContactSection.jsx` — Controlled React contact form calling `POST /api/contact`
  - `src/components/LightboxModal.jsx` — Accessible preview modal (Escape + backdrop close)
- `server/index.js` — Node.js + Express backend:
  - `GET /api/health` — Server status & publication counts
  - `GET /api/portfolio` — Serves structured portfolio data from `server/data/portfolio.json`
  - `POST /api/contact` — Validates & saves inquiries to `server/data/inquiries.json`
  - Serves `/assets/*` (CV PDF, 4 thesis PDFs, 4 university logos, 18 book covers) and built React bundle (`dist/`)
- `public/assets/` & `assets/` — Local static PDFs and images (no WordPress links)
- `legacy/index.html` — Backup of the original single-file HTML snapshot

## Commands

```powershell
# Install dependencies
npm.cmd install

# Build the React frontend into dist/
npm.cmd run build

# Run the production Node.js + Express + React server (http://localhost:8080)
npm.cmd start

# Or run dev mode (Node API on :8080 + Vite HMR on :5173)
npm.cmd run dev
```
