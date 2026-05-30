import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAdpbT1aEcRWjS8dXJUzxQjX9H8xbzM664",
  authDomain: "pawtastic-treats.firebaseapp.com",
  projectId: "pawtastic-treats",
  storageBucket: "pawtastic-treats.firebasestorage.app",
  messagingSenderId: "355494679664",
  appId: "1:355494679664:web:51ad1d281372ac979750b5",
  measurementId: "G-BRGRDNZD48"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);