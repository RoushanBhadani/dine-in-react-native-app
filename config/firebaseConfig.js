// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAbaC48MROTmsKYaXstZf9-63Xtjnc8qCw",
  authDomain: "dine-in-app-63e64.firebaseapp.com",
  projectId: "dine-in-app-63e64",
  storageBucket: "dine-in-app-63e64.firebasestorage.app",
  messagingSenderId: "338409914026",
  appId: "1:338409914026:web:928d0dccae123b85889ad3"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)