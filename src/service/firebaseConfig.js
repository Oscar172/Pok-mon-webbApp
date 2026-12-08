/* Information gathered from firebase */

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAT0Eze5qI04uCS-AlFoGRu7zgNpa4Q46c",
  authDomain: "dh2642-1a6e2.firebaseapp.com",
  projectId: "dh2642-1a6e2",
  storageBucket: "dh2642-1a6e2.firebasestorage.app",
  messagingSenderId: "488209571193",
  appId: "1:488209571193:web:c1f6f79e04d2c8e82aa3a8",
  measurementId: "G-2M2HL2TMFV"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
