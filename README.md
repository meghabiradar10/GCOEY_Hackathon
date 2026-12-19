# GramAI – Rural Services on Demand

**GramAI** is a React + Vite web application designed to empower smart villages and farmers with agricultural services, equipment rentals, logistics, crop scan demo, government scheme guidance, marketplace shopping, land leasing, and financial management.

Frontend prototype. Data is stored in the browser's `localStorage` (no backend/database yet). Login is a demo login. Deployed on Firebase Hosting.

Live deployment: https://gramai-30c5f.web.app

---

## Features

### Farmer Tools & Services
- **Dashboard (`/`)** – Role-aware overview of bookings, wallet balance, recent activities, and quick access to services.
- **Rent a Tractor (`/tractors`)** – Browse and book tractors and farm machinery with GPS map support (`leaflet` / `react-leaflet`).
- **Agri Logistics (`/logistics`)** – Book agricultural transport and track logistics requests.
- **Land Lease & Rent (`/land-lease`)** – Search and list farmland for lease, inspect soil type and lease duration, and generate lease agreements.
- **Rural Services (`/services`)** – Hire local rural service providers.
- **AI Crop Scan (`/ai-scan`)** – MobileNet image classification with a rule-based mapping to a sample disease list (demo), plus PDF report export (`jspdf`).
- **Govt Buddy AI (`/chatbot`)** – Rule-based assistant using keyword matching against an inlined knowledge base for farming and government scheme queries.
- **Govt Schemes (`/government-schemes`)** – Browse government agricultural schemes.
- **Money Manager (`/financial-planning`)** & **Farm Calculator (`/farm-calculator`)** – Farm budgeting, charts (`chart.js` / `react-chartjs-2`), and calculation utilities.
- **Farming Solutions (`/farming-solutions`)** – Guides and solutions for crops and farming practices.
- **Agri Market (`/agri-market`)** – Browse agricultural inputs (fertilizers, seeds, pesticides, insecticides, machinery, tools), manage cart, checkout, and download receipts.

### Multi-Role Support & Account Management
- **Provider Hub (`/provider-hub`)** – Dedicated workspace for equipment and service providers (`provider` role).
- **Admin Hub (`/admin`, `/admin/:tab`)** – Platform administration, user management, reports, and system settings (`admin` / `superadmin` roles).
- **My Wallet (`/wallet`)**, **Notifications (`/notifications`)**, and **Upgrade Hub (`/pricing`)** – Shared across farmer and provider accounts.
- **Multi-Language & Theme** – Switch between **English (`en`)**, **Marathi (`mr`)**, and **Hindi (`hi`)**, plus light/dark theme support.

---

## Demo Authentication

Authentication in `src/context/AuthContext.jsx` uses simulated OTP and demo accounts stored in `localStorage` (`gramai_session`):

- **Demo OTP**: `1234` (or leave blank on the OTP step)
- **Demo Accounts**:
  - **Farmer**: `Rajesh Farmer` (`9876543210`)
  - **Provider**: `Raju Patil Farm Services` (`9876543211`) / `Sanjay Deshmukh Rentals` (`9876543212`)
  - **Admin**: `System Admin` (`9876543213`)

---

## Tech Stack

- **Frontend**: React, Vite, React Router (`react-router-dom`)
- **Styling & Animation**: Tailwind CSS, Framer Motion, Lucide React, `clsx`, `tailwind-merge`
- **AI & Data Visualization**: TensorFlow.js (`@tensorflow/tfjs`) + MobileNet (`@tensorflow-models/mobilenet`), Chart.js (`chart.js` / `react-chartjs-2`)
- **Maps & Utilities**: Leaflet (`leaflet` / `react-leaflet`), jsPDF (`jspdf`), `react-toastify`

---

## Project Structure

```text
.
├── public/                 # Static assets (lands, products, icons)
├── src/
│   ├── components/
│   │   ├── common/         # GpsMap, LocationSearch, Skeleton
│   │   └── layout/         # Navbar, Sidebar
│   ├── context/            # AuthContext, LanguageContext, ThemeContext, WalletContext
│   ├── data/               # mockDB, platformStore
│   ├── pages/              # Route pages (Dashboard, TractorBooking, AICropScan, etc.)
│   ├── App.jsx             # App routes and role-protected routing
│   └── main.jsx            # Entry point and context providers
├── render.yaml             # Render static site configuration
├── package.json
└── vite.config.js
```

---

## Getting Started

### Prerequisites
- Node.js `>= 20` and `npm`

### Installation & Local Development

```bash
npm install
npm run dev
```

The development server runs by default at `http://localhost:5173/`.

### Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start Vite development server |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Run ESLint across the project |

---

## Deployment

Built static assets from `dist/` (`npm run build`) are deployed on Firebase Hosting (`https://gramai-30c5f.web.app`). A Render static site configuration is also included in `render.yaml`.

---

## Limitations / Roadmap

- **Backend & Authentication**: Replace `localStorage` persistence and demo OTP login with a real backend database and production authentication.
- **Crop Disease Model**: Replace the generic MobileNet + keyword heuristic mapping with a dedicated trained plant-disease detection model.
- **Payment Gateway**: Integrate a real payment gateway for wallet top-ups and marketplace/booking transactions.
