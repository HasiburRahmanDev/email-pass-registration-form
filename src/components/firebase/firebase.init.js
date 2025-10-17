// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDJsPA71Fd7D5BdC8WkuePA3Qu_qNdCBaQ",
  authDomain: "email-password-auth-9cfc8.firebaseapp.com",
  projectId: "email-password-auth-9cfc8",
  storageBucket: "email-password-auth-9cfc8.firebasestorage.app",
  messagingSenderId: "1096965590879",
  appId: "1:1096965590879:web:3b04626c9777e7cde770ea",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
