// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA2AioPp_caWv8wBvasR6UqXcP3qii-Wys",
  authDomain: "employee-management-syst-7fbd5.firebaseapp.com",
  projectId: "employee-management-syst-7fbd5",
  storageBucket: "employee-management-syst-7fbd5.firebasestorage.app",
  messagingSenderId: "542558936678",
  appId: "1:542558936678:web:e733d96e3113c537c1d7a7"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

// we are connecting our application with database
export const db = getFirestore(app)