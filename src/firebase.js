import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDfTn-xK8i5-yRMqwui30oBxRwAr_wOBvw",
  authDomain: "cedracare.firebaseapp.com",
  projectId: "cedracare",
  storageBucket: "cedracare.firebasestorage.app",
  messagingSenderId: "889323871877",
  appId: "1:889323871877:web:f78fc1562597ff841913ec"
};


const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);