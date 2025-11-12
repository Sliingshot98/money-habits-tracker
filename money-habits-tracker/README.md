# Money Habits Tracker (JavaScript + Firebase)

A simple, faith‑/finance‑aligned tracker for daily money habits like **Giving / Saving / Spending**. Email/password auth with Firebase, habits stored in Firestore, daily check‑ins, and a weekly completions chart.

## Setup
1) **Create a Firebase project** → Enable **Authentication (Email/Password)** and **Firestore** (start in test mode for local dev).
2) Copy `.env.example` to `.env` and fill in from your Firebase console:
```
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=...
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```
3) Install & run:
```bash
npm i
npm run dev
```
4) Create an account in the UI and start adding habits. Click **Mark / Unmark** to toggle today’s completion.

## Notes
- Data model: `users/{uid}/habits/{hid}` with subcollection `checkins` documents like `{ date: 'YYYY-MM-DD', done: true }`.
- Weekly chart aggregates how many habits were completed each day across all habits.
- `src/lib/streak.js` includes pure helpers + unit tests (Vitest) to demonstrate AAA patterns.

## Next (easy upgrades)
- Per-habit streak badges using `calcStreak`
- Offline persistence
- Push notifications for reminders

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCZiFmnMNfqfezFLJRthyKUbHOO0KvLh8k",
  authDomain: "money-habits-tracker.firebaseapp.com",
  projectId: "money-habits-tracker",
  storageBucket: "money-habits-tracker.firebasestorage.app",
  messagingSenderId: "363775938345",
  appId: "1:363775938345:web:a49f35bdb656f9065f7138",
  measurementId: "G-F753E80HDN"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);