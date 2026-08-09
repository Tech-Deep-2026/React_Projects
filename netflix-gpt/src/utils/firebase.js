// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyB2-L-f1UyNknM_pYJq0yqboVpvYsYaCwg",
  authDomain: "netflix-gpt-9a8ba.firebaseapp.com",
  projectId: "netflix-gpt-9a8ba",
  storageBucket: "netflix-gpt-9a8ba.firebasestorage.app",
  messagingSenderId: "248572399043",
  appId: "1:248572399043:web:be6be7055f75487bd24176",
  measurementId: "G-V79551P5J1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth();