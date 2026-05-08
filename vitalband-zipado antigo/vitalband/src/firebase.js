import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDQWYYwgoJdtkJ20pvA7Q5QsuHbhKWdOGY",
  authDomain: "vitalband-f8eeb.firebaseapp.com",
  projectId: "vitalband-f8eeb",
  storageBucket: "vitalband-f8eeb.firebasestorage.app",
  messagingSenderId: "692000883876",
  appId: "1:692000883876:web:c09a24d6675bb2b6b55231"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);