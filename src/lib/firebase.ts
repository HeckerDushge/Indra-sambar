import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
  apiKey: "AIzaSyBqUm_5cmgEEU0p_AwfTbUivWaRtysi1F8",
  authDomain: "indra-746bc.firebaseapp.com",
  projectId: "indra-746bc",
  storageBucket: "indra-746bc.firebasestorage.app",
  messagingSenderId: "735454321678",
  appId: "1:735454321678:web:f1249391cc65b20c0c305f",
  measurementId: "G-93QRCM9RF1"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

// Initialize Storage
export const storage = getStorage(app);

export default app;
