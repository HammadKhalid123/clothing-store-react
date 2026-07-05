// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAcRusfvp8zFNsXdKlLg0wj-NauHa7Srho",
  authDomain: "cloth-4f25e.firebaseapp.com",
  projectId: "cloth-4f25e",
  storageBucket: "cloth-4f25e.firebasestorage.app",
  messagingSenderId: "489303613041",
  appId: "1:489303613041:web:905471ffb7e4e602d7c5d0",
  measurementId: "G-N5Y59PQ1SH"
};


const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export { auth,app };