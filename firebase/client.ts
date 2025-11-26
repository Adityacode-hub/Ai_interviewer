// Import the functions you need from the SDKs you need
import { initializeApp,getApp,getApps } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore }  from 'firebase/firestore';
const firebaseConfig = {
  apiKey: "AIzaSyDxchvTCdnbjkmH7F13XWivTvHD4Q93e9s",
  authDomain: "prepwise-f88f8.firebaseapp.com",
  projectId: "prepwise-f88f8",
  storageBucket: "prepwise-f88f8.firebasestorage.app",
  messagingSenderId: "49922835126",
  appId: "1:49922835126:web:9dee49b15ad5aa7b665c17",
  measurementId: "G-30NPCZR7MZ"
};

// Initialize Firebase
const app =!getApps.length? initializeApp(firebaseConfig):getApp();
export const auth=getAuth(app);
export const db= getFirestore(app);