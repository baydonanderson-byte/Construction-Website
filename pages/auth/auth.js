// Firebase imports
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import {
  getAuth,
  signInWithEmailAndPassword,
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

// Your Firebase config (replace with your real one)
const firebaseConfig = {
  apiKey: "AIzaSyC4WnFAiJZkjmPLfjGwH6BgQqRRxRBPCRw",
  authDomain: "spiderweb-mark7.firebaseapp.com",
  projectId: "spiderweb-mark7",
  storageBucket: "spiderweb-mark7.firebasestorage.app",
  messagingSenderId: "578678268667",
  appId: "1:578678268667:web:82f777f65f168c044d465e",
};

// Init
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

// Login function
window.login = async function () {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    const userCred = await signInWithEmailAndPassword(auth, email, password);
    console.log("Logged in:", userCred.user);
    alert("Logged in!");
    // redirect
    // window.location = "/dashboard.html";
  } catch (err) {
    alert(err.message);
  }
};
