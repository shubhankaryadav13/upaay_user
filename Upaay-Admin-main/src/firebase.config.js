import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
import { getStorage } from "firebase/storage";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAni1RGhoWqh8E8l9Twjd0jesLGhUUN_mU",
  authDomain: "upaay-001.firebaseapp.com",
  projectId: "upaay-001",
  storageBucket: "upaay-001.firebasestorage.app",
  messagingSenderId: "462784924493",
  appId: "1:462784924493:web:3da9fa1b21c30540b84504"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app); // Firestore database
const auth = getAuth(app); // Firebase Authentication
const storage = getStorage(app); // Firebase Authentication

export { app, db, auth, storage };