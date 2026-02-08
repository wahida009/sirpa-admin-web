// firebase.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyBce7-XN6Yir80ket7pxNCm5LZKslmcEsU",
  authDomain: "sirpa-system.firebaseapp.com",
  projectId: "sirpa-system",
  storageBucket: "sirpa-system.appspot.com",
  messagingSenderId: "257994370622",
  appId: "1:257994370622:web:310e40a389c4c14bfb2b6f"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);
export const auth = getAuth(app);
