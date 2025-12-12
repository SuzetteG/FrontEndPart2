// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCk_I1N2lIFbJHuFb2_HhuYDJLPWsQmU1E",
  authDomain: "baas-1186c.firebaseapp.com",
  projectId: "baas-1186c",
  storageBucket: "baas-1186c.firebasestorage.app",
  messagingSenderId: "397427350112",
  appId: "1:397427350112:web:d54ae50e819632d6c6c105",
  measurementId: "G-SCM0MGXPJ5"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// const analytics = getAnalytics(app); // Remove or comment out if not used

export const auth = getAuth(app);