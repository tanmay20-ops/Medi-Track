// firebaseConfig.ts
import { initializeApp } from 'firebase/app';
// 1. Add these new imports for persistence
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage';

const firebaseConfig = {
  apiKey: "AIzaSyB7AQR35ECoHBnN8gy5Tip-sxgg-KGegns",
  authDomain: "medi-track-a2e04.firebaseapp.com",
  projectId: "medi-track-a2e04",
  storageBucket: "medi-track-a2e04.firebasestorage.app",
  messagingSenderId: "82927602322",
  appId: "1:82927602322:web:ae4ce34867f16fea3ff44b"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

// 2. Initialize Auth with Persistence (This keeps them logged in!)
// @ts-ignore
export const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});