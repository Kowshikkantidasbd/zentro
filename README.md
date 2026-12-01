<div align="center">

# 🛍️ Zentro — Standalone Frontend

[![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-yellow?style=for-the-badge)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-cyan?style=for-the-badge)](https://tailwindcss.com/)
[![Firebase](https://img.shields.io/badge/Hosting-Firebase-orange?style=for-the-badge)](https://firebase.google.com/)

</div>

> **Zentro Frontend** একটি সম্পূর্ণ স্বয়ংসম্পূর্ণ (Standalone) React + Vite + Tailwind + Firebase ফ্রন্টএন্ড।
> এখানে কোনো ব্যাকএন্ড সার্ভার কোড বা প্রাইভেট সিক্রেট কী নেই। ফোল্ডারটি আলাদাভাবে কপি করে **Firebase Hosting, Vercel বা Netlify**-এ সরাসরি লাইভ করতে পারবেন।

---

## 📂 ফোল্ডার স্ট্রাকচার

```text
frontend/
├── firebase.json          # Firebase Hosting কনফিগারেশন
├── .firebaserc            # ফায়ারবেস প্রোজেক্ট আইডি
├── .env.example           # এনভায়রনমেন্ট টেমপ্লেট
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
├── public/                # স্ট্যাটিক অ্যাসেট
└── src/
    ├── components/        # রಿಯাস্ক কম্পোনেন্টসমূহ
    ├── pages/             # পেজ রাউটস
    ├── lib/               # ফায়ারবেস ও ইউটিলিটি লাইব্রেরি
    ├── config/            # ফায়ারবেস কনফিগ
    └── hooks/             # কাস্টম হুকসমূহ
```

---

## 🖥️ লোকালি চালানো

```bash
# ১. ফ্রন্টএন্ড ফোল্ডারে যান
cd frontend

# ২. প্যাকেজ ইনস্টল করুন (ইনস্টল করা আছে, তবুও যাচাই করুন)
npm install

# ৩. এনভায়রনমেন্ট ফাইল তৈরি করুন
cp .env.example .env

# ৪. .env ফাইলটি এডিট করুন:
#    - VITE_API_BASE_URL → আপনার লাইভ ব্যাকএন্ড URL (যেমন https://zenro-api.vercel.app)
#    - ফায়ারবেস কনফিগ → আপনার Firebase Console থেকে কপি করুন

# ৫. ডেভেলপমেন্ট সার্ভার চালু করুন
npm run dev

# ৬. ব্রাউজারে ওপেন করুন: http://localhost:5173
```

---

## ☁️ Firebase Hosting-এ লাইভ করা (adittod296@gmail.com)

### ধাপ ১: ফায়ারবেস প্রোজেক্ট তৈরি করুন
1. [console.firebase.com](https://console.firebase.com)-এ **adittod296@gmail.com** দিয়ে লগইন করুন
2. **Add Project** ক্লিক করুন → প্রোজেক্টের নাম দিন `zentro` (অথবা আপনার পছন্দের নাম)
3. প্রোজেক্ট তৈরি হওয়ার পর **Project Settings** (গিয়ার আইকন) → **General** ট্যাবে যান
4. **Your apps** সেকশনে **Add app** → elegir **Web (</>)** আইকন
5. আপনার 앱ের নাম দিন (যেমন: `zentro-web`) এবং রেজিস্টার করুন
6. firebase কনফিগ কোড কপি করুন (এই ধরনের হবে):

```javascript
const firebaseConfig = {
  apiKey: "AIzaSy....................",
  authDomain: "zentro-xxxx.firebaseapp.com",
  projectId: "zentro-xxxx",
  storageBucket: "zentro-xxxx.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abcdef123456"
};
```

### ধাপ ২: `frontend/.env` ফাইলে কনফিগ যোগ করুন

```env
# লাইভ ব্যাকএন্ড URL (ব্যাকএন্ড ডিপ্লয় করার পর পাবেন)
VITE_API_BASE_URL=https://zenro-api.vercel.app

# ফায়ারবেস ওয়েব 앱 কনফিগ (Firebase Console থেকে copied)
VITE_FIREBASE_API_KEY=AIzaSy....................
VITE_FIREBASE_AUTH_DOMAIN=zentro-xxxx.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=zentro-xxxx
VITE_FIREBASE_STORAGE_BUCKET=zentro-xxxx.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef123456

# অ্যাডমিন ইমেইল (UI অ্যাডমিন প্যানেলের জন্য)
VITE_ADMIN_EMAILS=adittod296@gmail.com
```

### ধাপ ৩: ফায়ারবেস কłem ইনস্টল ও লগইন করুন

```bash
# ফায়ারবেস টুলস গ্লোবালি ইনস্টল করুন (একবারে)
npm install -g firebase-tools

# ফায়ারবেসে লগইন করুন
firebase login

# প্রথম বারের জন্য ফায়ারবেস ইনিশিয়ালাইজ করুন
firebase init hosting
#   - Select an existing project → আপনার zentro প্রোজেক্ট বেছে নিন
#   - Public directory → dist
#   - Single-page app → Yes
```

### ধাপ ৪: বিল্ড ও ডিপ্লয় করুন

```bash
# বিল্ড ও ডিপ্লয় এক সাথে
npm run deploy:firebase

# অথবা আলাদা আলাদা
npm run build
firebase deploy --only hosting
```

ডিপ্লয় সফল হলে আপনার সাইট লাইভ হবে:
👉 `https://zenro-xxxx.web.app`

---

## 🔧 `.env.example` টেমপ্লেট

আপনার `frontend/.env.example` ফাইলে এটি থাকা উচিত:

```env
# =====================================================================
# Zentro — Frontend Environment Template (Vite)
# শুধুমাত্র VITE_* ভেরিয়েবল এখানে রাখুন — কখনো সিক্রেট কী রাখবেন না!
# =====================================================================

# লাইভ ব্যাকএন্ড URL (প্রোডাকশনে সেট করুন)
VITE_API_BASE_URL=https://zenro-api.vercel.app

# লোকাল ডেভ প্রoksi টার্গেট
VITE_DEV_API_TARGET=http://localhost:5000

# ফায়ারবেস ওয়েব 앱 কনফিগ (Firebase Console থেকে কপি করুন)
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=

# অ্যাডমিন ইমেইল
VITE_ADMIN_EMAILS=adittod296@gmail.com
```

---

## 🚀 দ্রুত ডিপ্লয় চেকলিস্ট

- [ ] ফায়ারবেস অ্যাকাউন্টে লগইন (adittod296@gmail.com)
- [ ] ফায়ারবেস প্রোজেক্ট তৈরি (`zentro`)
- [ ] ফায়ারবেস ওয়েব 앱 রেজিস্ট্রেশন → কনফিগ কপি
- [ ] ব্যাকএন্ড লাইভ (Vercel/Render) → URL কপি
- [ ] `frontend/.env`-এ ব্যাকএন্ড URL + ফায়ারবেস কনফিগ যোগ
- [ ] `npm run deploy:firebase` চালু
- [ ] `https://zenro-xxxx.web.app`-এ সাইট ওপেন করে যাচাই

---

<div align="center">

**Zentro Frontend** — Proudly built for Digital Shop T.M  
**Firebase Account:** adittod296@gmail.com

</div>
