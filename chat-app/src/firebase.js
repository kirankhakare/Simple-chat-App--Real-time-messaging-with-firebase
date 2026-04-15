// Import Firebase
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// 🔥 Your Firebase config (Firebase Console madhun copy kar)
const firebaseConfig = {
  apiKey: "AIzaSyB2LxSrsOboQ0YyF948GcNm9OB0CKB7Dtw",
  authDomain: "chat-app-b7671.firebaseapp.com",
  projectId: "chat-app-b7671",
  storageBucket: "chat-app-b7671.firebasestorage.app",
  messagingSenderId: "1048531635328",
  appId: "1:1048531635328:web:1ddcb926097e1266652a65",
  measurementId: "G-9BZ072V1LZ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// 🔥 Services export kar
export const db = getFirestore(app);   // Firestore (chat messages)
export const auth = getAuth(app);      // Authentication (future use)

// Optional: app export (rare case madhe use hota)
export default app;