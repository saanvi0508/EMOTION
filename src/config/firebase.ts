import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Replace this entire object with your Firebase configuration
const firebaseConfig =  {
  apiKey: "AIzaSyDFmyAPS0jQdt329w2-5kcVEJ3H0xmMSTw",
  authDomain: "emotion-8a6cc.firebaseapp.com",
  projectId: "emotion-8a6cc",
  storageBucket: "emotion-8a6cc.firebasestorage.app",
  messagingSenderId: "867574925980",
  appId: "1:867574925980:web:4598446200cf49dc3e7b59",
  measurementId: "G-00PVB71CQC"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;