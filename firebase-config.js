import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyCY6YUAOB61-dUOaYC47FP44h_qQ92kmLQ",
  authDomain: "attendance-81f4f.firebaseapp.com",
  projectId: "attendance-81f4f",
  storageBucket: "attendance-81f4f.firebasestorage.app",
  messagingSenderId: "82663631517",
  appId: "1:82663631517:web:cd103a6790f001c6ca8274"
};

export const configured = !firebaseConfig.apiKey.startsWith("PASTE");

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
