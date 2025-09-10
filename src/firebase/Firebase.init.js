// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBshd1RdR5CMsBnwhZThxrxuTPEKBUPwLQ",
  authDomain: "recipeapp-f7462.firebaseapp.com",
  projectId: "recipeapp-f7462",
  storageBucket: "recipeapp-f7462.firebasestorage.app",
  messagingSenderId: "737499718658",
  appId: "1:737499718658:web:302c391d3b11d69f61f31b"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Firebase Authentication and get a reference to the service
 export const auth = getAuth(app);