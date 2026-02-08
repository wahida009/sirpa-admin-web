// auth.js
import { auth, db } from "./firebase.js";
import {
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import {
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  try {
    // 🔐 Firebase Auth Login
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    const user = userCredential.user;

    // 🔍 Get user role from Firestore
    const userRef = doc(db, "users", user.uid);
    const userSnap = await getDoc(userRef);

    if (!userSnap.exists()) {
      alert("User record not found.");
      return;
    }

    const userData = userSnap.data();

    // ✅ Admin only
    if (userData.role !== "admin") {
      alert("Access denied. Admin only.");
      return;
    }

    // 🎉 Success
    window.location.href = "dashboard.html";

  } catch (error) {
    console.error("Login error:", error);
    alert("Invalid email or password.");
  }
});
