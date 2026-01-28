// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getFunctions } from "firebase/functions";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBXs1aNFdDyUUllHH5jTORi2aLkFrQF1Rc",
  authDomain: "mynewproject-ad511.firebaseapp.com",
  projectId: "mynewproject-ad511",
  storageBucket: "mynewproject-ad511.firebasestorage.app",
  messagingSenderId: "402799473988",
  appId: "1:402799473988:web:f15938f6fbbfcb55c05311",
  measurementId: "G-6VVQ0TK4SM"
};

const app = initializeApp(firebaseConfig);


export const db = getFirestore(app);
export const functions = getFunctions(app);