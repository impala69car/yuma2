// firebase.js
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyC4XhHhcSNq2utHBQHnAOtLyctZrllgZx0",
  authDomain: "android7-c43e9.firebaseapp.com",
  projectId: "android7-c43e9",
  storageBucket: "android7-c43e9.firebasestorage.app",
  messagingSenderId: "910306259883",
  appId: "1:910306259883:web:aaef943b55bfc5e9ca58ee",
  measurementId: "G-5XKZGRBE3W"
};

// Инициализируем Firebase и экспортируем app, чтобы использовать его в других файлах
export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);