import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBYRUflrw3fu465b5oJuw3YdZe2aiims6w",
  authDomain: "firbase-basics-ecbe2.firebaseapp.com",
  projectId: "firbase-basics-ecbe2",
  storageBucket: "firbase-basics-ecbe2.firebasestorage.app",
  messagingSenderId: "164550993253",
  appId: "1:164550993253:web:e5780325751f197cac6d8c",
  measurementId: "G-2WMLELYQJL"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
