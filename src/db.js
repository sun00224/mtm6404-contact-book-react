// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyApXEUD11cLkEG50TSV1ld25eN-Hje0aDk",
  authDomain: "contact-book-46e87.firebaseapp.com",
  projectId: "contact-book-46e87",
  storageBucket: "contact-book-46e87.firebasestorage.app",
  messagingSenderId: "458986471912",
  appId: "1:458986471912:web:c443b37d5459c90999245d"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);