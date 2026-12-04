<div align="center">

<img src="./docs/hero-3d.svg" alt="Zentro Frontend 3D Banner" width="100%" />

<br />

[![React](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=000000)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?style=for-the-badge&logo=typescript&logoColor=FFFFFF)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.2-646CFF?style=for-the-badge&logo=vite&logoColor=FFFFFF)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=FFFFFF)](https://tailwindcss.com/)
[![Motion](https://img.shields.io/badge/Motion-12.23-FF4154?style=for-the-badge&logo=framer&logoColor=FFFFFF)](https://motion.dev/)
[![n8n](https://img.shields.io/badge/n8n-Automation-EA4B71?style=for-the-badge&logo=n8n&logoColor=FFFFFF)](https://n8n.io/)
[![Firebase](https://img.shields.io/badge/Firebase_Hosting-13.4-FFCA28?style=for-the-badge&logo=firebase&logoColor=000000)](https://firebase.google.com/)

<h3>⚡ 3D-Styled, AI-Powered Digital Marketplace &amp; Admin Storefront (<code>@zentro/web</code>)</h3>

<p>
  <a href="#how-it-works">How It Works</a> •
  <a href="#features">Features</a> •
  <a href="#tech-stack">Tech Stack</a> •
  <a href="#routes">Routes</a> •
  <a href="#local-setup">Local Setup</a> •
  <a href="#deploy">Firebase Deploy</a> •
  <a href="#n8n-automation">n8n Automation</a>
</p>

</div>

---

> **Zentro Frontend (`@zentro/web`)** is a standalone, production-ready **React 19 + Vite 6 + Tailwind CSS v4** e-commerce SPA (Single Page Application).  
> It combines 3D isometric category icons, glassmorphism and animated particle backgrounds, a **Gemini AI Product Assistant**, **Better Auth + Firebase Google Sign-In**, real-time admin analytics, **n8n workflow automation**, and client-side **PDF invoice export**.

---

<a id="how-it-works"></a>
## 🧠 How It Works

<div align="center">
  <img src="./docs/architecture-3d.svg" alt="Zentro Frontend 3D Architecture Flow" width="100%" />
</div>

### End-to-End Flow

```mermaid
flowchart LR
    U["👤 Customer / Admin"] --> FH["🔥 Firebase Hosting CDN<br/>(dist/ + SPA Rewrite)"]
    FH --> RR["🧭 React 19 + Router v7<br/>(lazyRetry Code-Splitting)"]
    RR --> UI["🎨 3D Icons + Motion UI<br/>(LanguageContext + Theme)"]
    RR --> AUTH["🔐 Dual Auth Layer<br/>(Better Auth + Firebase Auth)"]
    RR --> API["🔌 services/api.ts<br/>(REST + SSE Stream Client)"]
    API --> BE["⚡ Zentro Backend API<br/>(MongoDB + Gemini AI + n8n)"]
```

1. **Fast Delivery & Caching:** Firebase Hosting (`firebase.json`) serves `/assets/**` with 1-year `immutable` caching and rewrites SPA routes to `/index.html`. Route modules use `utils/lazyRetry.ts` for code-splitting with automatic chunk retry recovery.
2. **Instant Hydration & Sync:** On startup, `bootstrapApi` loads products, categories, banners, and site configuration from the backend while `localStorage` (`elora-cached-products`) provides immediate cached rendering.
3. **Dual Authentication:** Users can sign in via **Better Auth** (`src/lib/auth-client.ts`) with email/password or **Firebase Google Sign-In** (`src/lib/firebase.ts`), synchronized via session cookies and Bearer tokens.
4. **Server-Verified Checkout & PDF Invoices:** Cart totals, delivery charges, and coupon discounts are validated server-side before order creation, and `/invoice/:orderId` exports printable PDF invoices using `jsPDF` and `html2canvas`.

---

<a id="features"></a>
## ✨ Features

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🛍️ Storefront &amp; Shopping Experience</h3>
      <ul>
        <li><b>3D Isometric Icon Grid:</b> Custom beveled 3D SVG category icons (<code>Category3DIcons.tsx</code>) with smart category routing.</li>
        <li><b>Dynamic 3D Glass &amp; Theme Engine:</b> Gradient, image, blur, particle, and dark/light modes powered by <code>BackgroundLayer.tsx</code>.</li>
        <li><b>Hero Slider &amp; Flash Sales:</b> Live server-synced countdown timer (<code>FlashSaleCountdown.tsx</code>) and mobile hero banner.</li>
        <li><b>Smart Search &amp; Filtering:</b> Price range, category, sorting, and sidebar filters (<code>SearchFiltersSidebar.tsx</code>).</li>
        <li><b>Product Engagement:</b> Quick View, Product Comparison, Size Guide, Recently Viewed, Verified Reviews, and Product Q&amp;A.</li>
        <li><b>Bilingual UI Switcher:</b> Instant English/Bengali UI switching via <code>LanguageSwitcher.tsx</code> and <code>LanguageContext.tsx</code>.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>🤖 AI, Automation &amp; Admin Control</h3>
      <ul>
        <li><b>Gemini AI Product Assistant:</b> Streaming product Q&amp;A and recommendations via <code>AiProductAssistant.tsx</code>.</li>
        <li><b>Live Support Chat:</b> Customer-to-support real-time chat widget (<code>LiveChatWidget.tsx</code>, <code>ChatModal.tsx</code>).</li>
        <li><b>Cart, Wishlist &amp; Checkout:</b> Slide-over Cart &amp; Wishlist sidebars, promo codes, and COD / bKash / Nagad / card payment flow.</li>
        <li><b>Order Tracking &amp; PDF Invoices:</b> Real-time order status tracking and 1-click PDF invoice downloads in <code>InvoicePage.tsx</code>.</li>
        <li><b>n8n Workflow Automation Panel:</b> Built-in <code>N8nAutomationPanel.tsx</code> inside <code>SiteMasterControl</code> to manage webhook URLs, secrets, event triggers, test pings, and delivery logs.</li>
        <li><b>17+ Admin Modules:</b> Recharts analytics, products, orders, payments, coupons, returns, reviews, banners, ad boards, roles, audit logs, and system health.</li>
      </ul>
    </td>
  </tr>
</table>

---

<a id="tech-stack"></a>
## 🛠️ Tech Stack

| Category | Technology & Version | Where & How It Is Used |
| :--- | :--- | :--- |
| **Core UI Framework** | `react` `^19.0.1`, `react-dom` `^19.0.1` | Full SPA components, hooks, contexts, and modals |
| **Language** | `typescript` `~5.8.2` | Type-safe domain models (`src/types.ts`) and API contracts |
| **Build Tool & Dev Server** | `vite` `^6.2.3`, `@vitejs/plugin-react` `^5.0.4` | Fast HMR development server and production bundler |
| **Styling Engine** | `tailwindcss` `^4.1.14`, `@tailwindcss/vite` `^4.1.14` | Utility-first responsive layout, glassmorphism, and theming |
| **Routing** | `react-router-dom` `^7.15.0` | Client-side routing and SEO category slug redirects |
| **Animations & 3D Feel** | `motion` `^12.23.24` | Page transitions, animated particles, and micro-interactions |
| **Icons & Visuals** | `lucide-react` `^0.546.0` + Custom 3D SVGs | Crisp UI icons and beveled 3D isometric icons in `Category3DIcons.tsx` |
| **Data Visualization** | `recharts` `^3.8.1` | Revenue, order, and traffic charts in `AdminAnalytics.tsx` |
| **Authentication** | `better-auth` `^1.7.25`, `firebase` `^13.4.0` | Email/password sessions, Google OAuth, and Firebase Google Sign-In |
| **PDF & Invoice Export** | `jspdf` `^4.2.1`, `html2canvas` `^1.4.1` | Client-side printable PDF invoice export in `InvoicePage.tsx` |
| **Workflow Automation** | `n8n` Webhooks (`N8nAutomationPanel.tsx`) | Admin UI connected to `/api/n8n/*` via `n8nApi` |
| **Hosting & CDN** | Firebase Hosting (`firebase.json`) | Global CDN hosting, `cleanUrls`, and SPA rewrites |

---

<a id="routes"></a>
## 🧭 Pages & Route Map

| Route | Component / Page | Purpose |
| :--- | :--- | :--- |
| `/` | `HomePage` | Hero slider, 3D category grid, flash sales, featured products |
| `/product/:productId` | `ProductModal` / Product Route | Product details, gallery, reviews, Q&amp;A, and AI assistant |
| `/search` | `SearchPage` | Advanced search, price range, and category filters |
| `/category/:categorySlug` | `CategoryRedirect` | SEO-friendly category slug redirect to filtered search |
| `/checkout` &amp; `/cart` | `CheckoutPage` | Shipping address, coupon validation, and payment selection |
| `/login` &amp; `/register` | `AuthPage` | Email/password and Firebase Google sign-in / sign-up |
| `/profile` | `ProfilePage` | User profile, saved addresses, order history, and tracking |
| `/invoice/:orderId` | `InvoicePage` | Official digital invoice view and PDF download |
| `/admin` &amp; `/dashboard/admin` | `AdminDashboard` | Full-stack admin, merchant, and n8n automation portal |

---

## 📂 Folder Structure

```text
frontend/
├── docs/                          # 3D SVG hero banner and architecture diagram
│   ├── hero-3d.svg
│   └── architecture-3d.svg
├── public/                        # Static public assets
├── src/
│   ├── app/                       # Page wrappers and root layout
│   ├── components/                # Storefront UI, modals, 3D icons, AI chat
│   │   ├── admin/                 # 17+ admin modules including N8nAutomationPanel.tsx
│   │   └── profile/               # Mobile profile view
│   ├── config/                    # Firebase client configuration
│   ├── constants/                 # Categories, locations, site & admin config
│   ├── contexts/                  # LanguageContext & FirebaseContext
│   ├── hooks/                     # useSEO, useSiteConfig
│   ├── lib/                       # Better Auth client & Firebase SDK initialization
│   ├── pages/                     # Core route pages
│   ├── services/                  # REST & SSE API client (api.ts, including n8nApi)
│   └── utils/                     # Formatting helpers & lazyRetry
├── firebase.json                  # Firebase Hosting config
├── .firebaserc                    # Firebase project alias (zentro-hq)
├── .env.example                   # Environment template
├── package.json
└── vite.config.ts
```

---

<a id="local-setup"></a>
## 🖥️ Local Setup

```powershell
# 1. Enter frontend directory
cd frontend

# 2. Install dependencies
npm install

# 3. Create local environment file
Copy-Item .env.example .env

# 4. Edit .env with your backend URL and Firebase Web config
# 5. Start dev server (http://localhost:5173)
npm run dev
```

### Environment Variables (`frontend/.env`)

> [!WARNING]
> Only put public `VITE_*` variables in `frontend/.env`—never store private API secrets or database credentials in the frontend.

| Variable | Description | Example Value |
| :--- | :--- | :--- |
| `VITE_API_BASE_URL` | Live backend API base URL | `https://zentro-api.vercel.app` |
| `VITE_DEV_API_TARGET` | Local dev proxy target | `http://localhost:5000` |
| `VITE_FIREBASE_API_KEY` | Firebase Web API Key | `AIzaSy...` |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase Auth Domain | `zentro-hq.firebaseapp.com` |
| `VITE_FIREBASE_PROJECT_ID` | Firebase Project ID | `zentro-hq` |
| `VITE_FIREBASE_STORAGE_BUCKET` | Firebase Storage Bucket | `zentro-hq.appspot.com` |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Messaging Sender ID | `131624094103` |
| `VITE_FIREBASE_APP_ID` | Firebase Web App ID | `1:131624094103:web:...` |
| `VITE_FIREBASE_MEASUREMENT_ID` | Google Analytics ID (optional) | `G-...` |
| `VITE_ADMIN_EMAILS` | Admin UI access email(s) | `adittod296@gmail.com` |

---

<a id="deploy"></a>
## ☁️ Firebase Hosting Deployment (`zentro-hq`)

1. Sign in to [Firebase Console](https://console.firebase.google.com) with **`adittod296@gmail.com`** and copy the Web App (`</>`) config from **`zentro-hq`** into `frontend/.env`.
2. Authenticate Firebase CLI and select the project:
   ```powershell
   firebase login
   firebase use zentro-hq
   ```
3. Run type-check, build, and deploy:
   ```powershell
   npm run lint
   npm run deploy:firebase
   ```

Live URL: **`https://zentro-hq.web.app`**

---

<a id="n8n-automation"></a>
## 🔄 n8n Workflow Automation Guide

1. Open `/admin` → **Site Master Control** → **9/9 `n8n Automation`**.
2. Paste your **n8n Webhook URL** (for example, `https://your-instance.app.n8n.cloud/webhook/zentro-events`) and an optional **Shared Secret**.
3. Toggle the events you want to stream to n8n (`order.created`, `order.status_updated`, `chat.message`, `return.created`).
4. Click **Save n8n Config**, then click **Send Test Ping** to verify connectivity and inspect live delivery logs.

---

<div align="center">

**Zentro Frontend (`@zentro/web`)** — Built with React 19, Vite 6, Tailwind v4, n8n &amp; Firebase Hosting  
**Firebase Project:** `zentro-hq` • **Admin:** `adittod296@gmail.com`

</div>
