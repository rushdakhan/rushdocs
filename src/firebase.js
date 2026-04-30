// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

import { getDatabase } from "firebase/database";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCphtjb1d3yCDj5JKdiFi6rK5DeGcC-hNo",
  authDomain: "rushdocs-9ceae.firebaseapp.com",
  projectId: "rushdocs-9ceae",
  storageBucket: "rushdocs-9ceae.firebasestorage.app",
  messagingSenderId: "305707940672",
  appId: "1:305707940672:web:47c962be14b5db849898a5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getDatabase(app);