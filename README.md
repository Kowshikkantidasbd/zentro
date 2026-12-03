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
  <a href="#how-it-works">কীভাবে কাজ করে</a> •
  <a href="#features">সুবিধাসমূহ</a> •
  <a href="#tech-stack">টেকনোলজি</a> •
  <a href="#routes">রাউট ম্যাপ</a> •
  <a href="#local-setup">লোকাল সেটআপ</a> •
  <a href="#deploy">Firebase ডিপ্লয়</a>
</p>

</div>

---

> **Zentro Frontend (`@zentro/web`)** একটি স্বয়ংসম্পূর্ণ (Standalone), প্রোডাকশন-রেডি **React 19 + Vite 6 + Tailwind CSS v4** ই-কমার্স SPA (Single Page Application)।  
> এখানে ৩ডি আইসোমেট্রিক ক্যাটাগরি আইকন, গ্লাসমর্ফিজম ও পার্টিকেল ব্যাকগ্রাউন্ড, **Gemini AI প্রোডাক্ট অ্যাসিস্ট্যান্ট**, **Better Auth + Firebase Google Sign-In**, রিয়েল-টাইম অ্যাডমিন অ্যানালিটিক্স এবং **PDF ইনভয়েস এক্সপোর্ট** সব একসাথে তৈরি করা আছে।

---

<a id="how-it-works"></a>
## 🧠 কীভাবে কাজ করে (How It Works)

<div align="center">
  <img src="./docs/architecture-3d.svg" alt="Zentro Frontend 3D Architecture Flow" width="100%" />
</div>

### ধাপে ধাপে কাজের প্রক্রিয়া

```mermaid
flowchart LR
    U["👤 ভিজিটর / কাস্টমার"] --> FH["🔥 Firebase Hosting CDN<br/>(dist/ + SPA Rewrite)"]
    FH --> RR["🧭 React 19 + Router v7<br/>(lazyRetry Code-Splitting)"]
    RR --> UI["🎨 3D Icons + Motion UI<br/>(LanguageContext + Theme)"]
    RR --> AUTH["🔐 Dual Auth Layer<br/>(Better Auth + Firebase Auth)"]
    RR --> API["🔌 services/api.ts<br/>(REST + SSE Stream Client)"]
    API --> BE["⚡ Zentro Backend API<br/>(MongoDB + Gemini 2.5 Flash)"]
```

1. **ফাস্ট লোডিং ও ক্যাশিং:** Firebase Hosting (`firebase.json`) স্ট্যাটিক অ্যাসেট (`/assets/**`) ১ বছরের `immutable` ক্যাশে সার্ভ করে এবং যেকোনো রাউট `/index.html`-এ রি-রাইট করে। প্রতিটি পেজ `utils/lazyRetry.ts` দিয়ে কোড-স্প্লিট করা, তাই নেটওয়ার্ক ঝামেলায় চাঙ্ক ফেইল হলেও অটো-রিট্রাই হয়।
2. **ডাটা সিঙ্ক ও অফলাইন রেজিলিয়েন্স:** সাইট ওপেন হলে `bootstrapApi` ব্যাকএন্ড থেকে প্রোডাক্ট, ক্যাটাগরি, ব্যানার ও সাইট কনফিগ আনে; একই সাথে `localStorage` ক্যাশ (`elora-cached-products`) ব্যবহার করে তাৎক্ষণিক রেন্ডার নিশ্চিত করে।
3. **ডুয়াল অথেনটিকেশন:** ইউজার ইমেইল/পাসওয়ার্ডের জন্য **Better Auth** (`src/lib/auth-client.ts`) অথবা এক-ক্লিক **Firebase Google Sign-In** (`src/lib/firebase.ts`) ব্যবহার করতে পারেন—দুই ক্ষেত্রেই ব্যাকএন্ডের সাথে Bearer টোকেন/সেশন কুকিতে সিঙ্ক থাকে।
4. **সার্ভার-ভেরিফাইড চেকআউট ও PDF:** কার্টে পণ্য যোগ করে চেকআউটে গেলে কুপন ও ডেলিভারি চার্জ ব্যাকএন্ডে যাচাই হয়, অর্ডার কনফার্ম হলে `/invoice/:orderId` থেকে `jsPDF` + `html2canvas` দিয়ে প্রিন্টেবল PDF ইনভয়েস ডাউনলোড করা যায়।

---

<a id="features"></a>
## ✨ মূল সুবিধাসমূহ (Features)

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🛍️ স্টোরফ্রন্ট ও শপিং অভিজ্ঞতা</h3>
      <ul>
        <li><b>3D আইসোমেট্রিক আইকন গ্রিড:</b> কাস্টম বেভেলড 3D SVG আইকন (<code>Category3DIcons.tsx</code>) ও স্মার্ট ক্যাটাগরি নেভিগেশন।</li>
        <li><b>ডাইনামিক 3D গ্লাস ও থিম ইঞ্জিন:</b> <code>BackgroundLayer.tsx</code>-এ গ্র্যাডিয়েন্ট, অ্যানিমেটেড পার্টিকেল, ব্লার ও ডার্ক/লাইট মোড সাপোর্ট।</li>
        <li><b>হিরো স্লাইডার ও ফ্ল্যাশ সেল:</b> লাইভ কাউন্টডাউন টাইমার (<code>FlashSaleCountdown.tsx</code>) ও মোবাইল-অপ্টিমাইজড হিরো ব্যানার।</li>
        <li><b>স্মার্ট সার্চ ও ফিল্টারিং:</b> ক্যাটাগরি, প্রাইস রেঞ্জ, সর্টিং ও সাইডবার ফিল্টার (<code>SearchFiltersSidebar.tsx</code>)।</li>
        <li><b>প্রোডাক্ট ইন্টারেকশন:</b> Quick View, Product Comparison, Size Guide, Recently Viewed, Verified Reviews এবং Q&amp;A সিস্টেম।</li>
        <li><b>বাংলা ও ইংরেজি সাপোর্ট:</b> তাৎক্ষণিক ভাষা পরিবর্তনের জন্য <code>LanguageSwitcher.tsx</code> ও <code>LanguageContext.tsx</code>।</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>🤖 AI, চেকআউট ও অ্যাডমিন কন্ট্রোল</h3>
      <ul>
        <li><b>Gemini AI প্রোডাক্ট অ্যাসিস্ট্যান্ট:</b> <code>AiProductAssistant.tsx</code>-এর মাধ্যমে পণ্যের স্পেসিফিকেশন, তুলনা ও সাজেশন চ্যাট (স্ট্রিমিং সাপোর্টসহ)।</li>
        <li><b>লাইভ সাপোর্ট চ্যাট:</b> কাস্টমার ও মার্চেন্ট/অ্যাডমিনের রিয়েল-টাইম চ্যাট উইজেট (<code>LiveChatWidget.tsx</code>, <code>ChatModal.tsx</code>)।</li>
        <li><b>কার্ট, উইশলিস্ট ও চেকআউট:</b> স্লাইড-ওভার Cart &amp; Wishlist সাইডবার, কুপন কোড, এবং COD / bKash / Nagad / SSLCommerz পেমেন্ট ফ্লো।</li>
        <li><b>অর্ডার ট্র্যাকিং ও PDF ইনভয়েস:</b> লাইভ পার্সেল স্ট্যাটাস এবং <code>InvoicePage.tsx</code>-এ ১-ক্লিক PDF ইনভয়েস জেনারেশন।</li>
        <li><b>n8n ওয়ার্কফ্লো অটোমেশন প্যানেল:</b> <code>N8nAutomationPanel.tsx</code>-এর মাধ্যমে অ্যাডমিন থেকেই Webhook URL, সিক্রেট, ইভেন্ট ট্রিগার (<code>order.created</code>, <code>order.status_updated</code>, <code>chat.message</code>, <code>return.created</code>), টেস্ট পিং ও ডেলিভারি লগ পরিচালনা।</li>
        <li><b>১৭+ মডিউলের অ্যাডমিন ড্যাশবোর্ড:</b> Recharts অ্যানালিটিক্স, প্রোডাক্ট/অর্ডার/পেমেন্ট/কুপন/রিটার্নস/রিভিউ/ব্যানার/অ্যাড-বোর্ড, রোল ম্যানেজমেন্ট, অডিট লগ, হেলথ মনিটর ও <code>SiteMasterControl</code>।</li>
      </ul>
    </td>
  </tr>
</table>

---

<a id="tech-stack"></a>
## 🛠️ ব্যবহৃত টেকনোলজি (Tech Stack)

| ক্যাটাগরি | টেকনোলজি ও ভার্সন | প্রজেক্টে যেখানে ও যেভাবে ব্যবহৃত হয়েছে |
| :--- | :--- | :--- |
| **Core UI Framework** | `react` `^19.0.1`, `react-dom` `^19.0.1` | সম্পূর্ণ SPA কম্পোনেন্ট, হুকস ও মডাল আর্কিটেকচার |
| **Language** | `typescript` `~5.8.2` | স্ট্রিক্ট টাইপ-সেফ মডেল (`src/types.ts`) ও API কন্ট্রাক্ট |
| **Build Tool & Dev Server** | `vite` `^6.2.3`, `@vitejs/plugin-react` `^5.0.4` | আল্ট্রা-ফাস্ট HMR ডেভ সার্ভার ও অপ্টিমাইজড প্রোডাকশন বান্ডলার |
| **Styling Engine** | `tailwindcss` `^4.1.14`, `@tailwindcss/vite` `^4.1.14` | ইউটিলিটি-ফার্স্ট রেসপন্সিভ ডিজাইন, গ্লাসমর্ফিজম ও ডার্ক/লাইট থিমিং |
| **Routing** | `react-router-dom` `^7.15.0` | ক্লায়েন্ট-সাইড পেজ রাউটিং ও ক্যাটাগরি স্লাগ রিডিরেক্ট |
| **Animations & 3D Feel** | `motion` `^12.23.24` | স্মুথ পেজ ট্রানজিশন, পার্টিকেল ব্যাকগ্রাউন্ড ও মাইক্রো-ইন্টারেকশন |
| **Icons & Visuals** | `lucide-react` `^0.546.0` + Custom 3D SVGs | ক্রিস্প UI আইকন ও `Category3DIcons.tsx`-এ বেভেলড 3D আইসোমেট্রিক আইকন |
| **Data Visualization** | `recharts` `^3.8.1` | `AdminAnalytics.tsx` ও ড্যাশবোর্ডে রেভিনিউ/অর্ডার চার্ট |
| **Authentication** | `better-auth` `^1.7.25`, `firebase` `^13.4.0` | ইমেইল/পাসওয়ার্ড সেশন, Google OAuth ও Firebase Google Sign-In |
| **PDF & Invoice Export** | `jspdf` `^4.2.1`, `html2canvas` `^1.4.1` | `InvoicePage.tsx`-এ ক্লায়েন্ট-সাইড প্রিন্টেবল PDF ইনভয়েস ডাউনলোড |
| **Workflow Automation** | `n8n` Webhooks (`N8nAutomationPanel.tsx`) | অ্যাডমিন ড্যাশবোর্ড থেকে `n8nApi` দিয়ে Webhook কনফিগ, টেস্ট পিং ও লগ মনিটরিং |
| **Hosting & CDN** | Firebase Hosting (`firebase.json`) | গ্লোবাল CDN ডেলিভারি, `cleanUrls` ও SPA রিরাইট |

---

<a id="routes"></a>
## 🧭 পেজ ও রাউট ম্যাপ

| রাউট (`Route`) | কম্পোনেন্ট / পেজ | কাজ |
| :--- | :--- | :--- |
| `/` | `HomePage` | হিরো ব্যানার, ৩ডি ক্যাটাগরি গ্রিড, ফ্ল্যাশ সেল, ফিচার্ড পণ্য |
| `/product/:productId` | `ProductModal` / Product Route | পণ্যের বিস্তারিত, গ্যালারি, রিভিউ, Q&amp;A ও AI চ্যাট |
| `/search` | `SearchPage` | অ্যাডভান্সড সার্চ, প্রাইস ও ক্যাটাগরি ফিল্টার |
| `/category/:categorySlug` | `CategoryRedirect` | SEO-ফ্রেন্ডলি ক্যাটাগরি স্লাগ থেকে ফিল্টার্ড সার্চে রিডিরেক্ট |
| `/checkout` ও `/cart` | `CheckoutPage` | শিপিং ঠিকানা, কুপন অ্যাপ্লাই ও পেমেন্ট সিলেকশন |
| `/login` ও `/register` | `AuthPage` | ইমেইল/পাসওয়ার্ড ও Firebase Google লগইন/সাইনআপ |
| `/profile` | `ProfilePage` | প্রোফাইল, সেভড ঠিকানা, অর্ডার হিস্ট্রি ও ট্র্যাকিং |
| `/invoice/:orderId` | `InvoicePage` | অফিশিয়াল ডিজিটাল ইনভয়েস ও PDF এক্সপোর্ট |
| `/admin` ও `/dashboard/admin` | `AdminDashboard` | ফুল-স্ট্যাক অ্যাডমিন ও মার্চেন্ট কন্ট্রোল প্যানেল |

---

## 📂 ফোল্ডার স্ট্রাকচার

```text
frontend/
├── docs/                          # README 3D ব্যানার ও আর্কিটেকচার SVG ডায়াগ্রাম
│   ├── hero-3d.svg
│   └── architecture-3d.svg
├── public/                        # স্ট্যাটিক অ্যাসেট
├── src/
│   ├── app/                       # Next-style পেজ এন্ট্রি ও লেআউট র‍্যাপার
│   ├── components/                # স্টোরফ্রন্ট UI, মডাল, 3D আইকন ও AI চ্যাট
│   │   ├── admin/                 # ১৭+ অ্যাডমিন মডিউল ও N8nAutomationPanel.tsx
│   │   └── profile/               # মোবাইল প্রোফাইল স্ক্রিন
│   ├── config/                    # Firebase অ্যাপ কনফিগারেশন
│   ├── constants/                 # ক্যাটাগরি, লোকেশন, সাইট ও অ্যাডমিন কনফিগ
│   ├── contexts/                  # LanguageContext (BN/EN) ও FirebaseContext
│   ├── hooks/                     # useSEO, useSiteConfig
│   ├── lib/                       # Better Auth Client ও Firebase SDK ইনিশিয়ালাইজার
│   ├── pages/                     # মূল পেজ কম্পোনেন্টসমূহ
│   ├── services/                  # কেন্দ্রীয় API ও SSE স্ট্রিম সার্ভিস (api.ts)
│   └── utils/                     # ফরম্যাটিং ও lazyRetry হেল্পার
├── firebase.json                  # Firebase Hosting ও ক্যাশিং কনফিগ
├── .firebaserc                    # Firebase প্রোজেক্ট আইডি (zentro-hq)
├── .env.example                   # এনভায়রনমেন্ট টেমপ্লেট
├── package.json
└── vite.config.ts
```

---

<a id="local-setup"></a>
## 🖥️ লোকালি চালানো

```powershell
# ১. frontend ফোল্ডারে যান
cd frontend

# ২. ডিপেন্ডেন্সি ইনস্টল করুন
npm install

# ৩. এনভায়রনমেন্ট ফাইল তৈরি করুন
Copy-Item .env.example .env

# ৪. .env ফাইল এডিট করে আপনার ব্যাকএন্ড URL ও Firebase ওয়েব কনফিগ বসান
# ৫. ডেভেলপমেন্ট সার্ভার চালু করুন (http://localhost:5173)
npm run dev
```

### অত্যাবশ্যকীয় এনভায়রনমেন্ট ভেরিয়েবল (`frontend/.env`)

> [!WARNING]
> ফ্রন্টএন্ডের `.env`-এ **শুধুমাত্র `VITE_*` পাবলিক কনফিগ** রাখুন—কখনোই প্রাইভেট API সিক্রেট বা ডাটাবেস পাসওয়ার্ড রাখবেন না।

| ভেরিয়েবল | কাজ | উদাহরণ মান |
| :--- | :--- | :--- |
| `VITE_API_BASE_URL` | লাইভ ব্যাকএন্ড API URL | `https://zentro-api.vercel.app` |
| `VITE_DEV_API_TARGET` | লোকাল ডেভ প্রক্সি টার্গেট | `http://localhost:5000` |
| `VITE_FIREBASE_API_KEY` | Firebase Web API Key | `AIzaSy...` |
| `VITE_FIREBASE_AUTH_DOMAIN` | Firebase Auth Domain | `zentro-hq.firebaseapp.com` |
| `VITE_FIREBASE_PROJECT_ID` | Firebase Project ID | `zentro-hq` |
| `VITE_FIREBASE_STORAGE_BUCKET` | Firebase Storage Bucket | `zentro-hq.appspot.com` |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Messaging Sender ID | `131624094103` |
| `VITE_FIREBASE_APP_ID` | Firebase Web App ID | `1:131624094103:web:...` |
| `VITE_FIREBASE_MEASUREMENT_ID` | Analytics ID (ঐচ্ছিক) | `G-...` |
| `VITE_ADMIN_EMAILS` | UI অ্যাডমিন প্যানেল অ্যাক্সেস ইমেইল | `adittod296@gmail.com` |

---

<a id="deploy"></a>
## ☁️ Firebase Hosting-এ ডিপ্লয় (`zentro-hq`)

### ১. Firebase কনসোল ও CLI লগইন
1. [console.firebase.google.com](https://console.firebase.google.com)-এ **`adittod296@gmail.com`** দিয়ে লগইন করে **`zentro-hq`** প্রোজেক্টের **Web App (`</>`)** কনফিগটি `frontend/.env`-এ বসান।
2. টার্মিনালে Firebase CLI-তে লগইন ও প্রোজেক্ট সিলেক্ট করুন:
   ```powershell
   firebase login
   firebase use zentro-hq
   ```

### ২. বিল্ড, টাইপ-চেক ও লাইভ ডিপ্লয়
```powershell
# টাইপ-চেক
npm run lint

# প্রোডাকশন বিল্ড + Firebase Hosting-এ ডিপ্লয়
npm run deploy:firebase
```

ডিপ্লয় সম্পন্ন হলে আপনার সাইট লাইভ হবে: **`https://zentro-hq.web.app`**

---

## 🔄 n8n অটোমেশন ব্যবহারের নিয়ম (Admin Dashboard)

1. আপনার সাইটের `/admin` → **Site Master Control** → **9/9 `n8n Automation`** ট্যাবে যান।
2. **n8n Webhook URL** (যেমন: `https://your-n8n.app.n8n.cloud/webhook/zentro-events`) এবং ঐচ্ছিক **Shared Secret** বসান।
3. যে ইভেন্টগুলোতে n8n ওয়ার্কফ্লো চালাতে চান সেগুলো চালু করুন (`order.created`, `order.status_updated`, `chat.message`, `return.created`)।
4. **Save n8n Config** ক্লিক করে **Send Test Ping** দিয়ে সাথে সাথেই সংযোগ ও ডেলিভারি লগ যাচাই করুন।

---

<div align="center">

**Zentro Frontend (`@zentro/web`)** — Built with React 19, Vite 6, Tailwind v4 &amp; Firebase Hosting  
**Firebase Project:** `zentro-hq` • **Admin:** `adittod296@gmail.com`

</div>
