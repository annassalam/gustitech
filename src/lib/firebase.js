
// src/lib/firebase.js
// Ganti konfigurasi ini dengan konfigurasi Firebase project Anda
// Dapatkan dari: Firebase Console > Project Settings > General > Your apps > SDK setup and configuration

import { initializeApp } from "firebase/app";
import {
  getFirestore,
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  setDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp,
  Timestamp,
} from "firebase/firestore";

// ============================
// GANTI DENGAN KONFIGURASI ANDA
// ============================
const firebaseConfig = {
  apiKey: "AIzaSyBukezfVZSUf8uUrBDfFoEwcO8CG2HQfTY",
  authDomain: "fir-android-e5adc.firebaseapp.com",
  projectId: "fir-android-e5adc",
  storageBucket: "fir-android-e5adc.firebasestorage.app",
  messagingSenderId: "669294682789",
  appId: "1:669294682789:web:23be83e74c918f0b39634c",
  measurementId: "G-SJDW0NLC5R"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export {
  db,
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  setDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp,
  Timestamp,
};