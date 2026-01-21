import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// TODO: Replace with your Firebase project configuration
// Get these values from Firebase Console > Project Settings > General > Your apps > SDK setup and configuration
 const firebaseConfig = {
  apiKey: "AIzaSyDwGcHuxF252MgDeXuNSACkzyURxJ4rorA",
  authDomain: "latmate-journal.firebaseapp.com",
  projectId: "latmate-journal",
  storageBucket: "latmate-journal.firebasestorage.app",
  messagingSenderId: "874813019410",
  appId: "1:874813019410:web:fb3c590f404ce60aec0fcb",
  measurementId: "G-5K7RCFQ9RF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

// Initialize Auth
export const auth = getAuth(app);

export default app;
