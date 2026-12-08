/* Information gathered from firebase */

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAT0Eze5qI04uCS-AlFoGRu7zgNpa4Q46c",
  authDomain: "dh2642-1a6e2.firebaseapp.com",
  projectId: "dh2642-1a6e2",
  storageBucket: "dh2642-1a6e2.firebasestorage.app",
  messagingSenderId: "488209571193",
  appId: "1:488209571193:web:c281fae8dd3f1ba52aa3a8",
  measurementId: "G-WD55V8XBDM"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
