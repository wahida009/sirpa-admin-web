// users.js
import { auth, db } from "./firebase.js";
import {
  createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import {
  collection,
  getDocs,
  doc,
  setDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const form = document.getElementById("addUserForm");
const usersTable = document.getElementById("usersTable");

// 🔹 Add new user
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const role = document.getElementById("role").value;

  try {
    // 1️⃣ Create Auth account
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    const user = userCredential.user;

    // 2️⃣ Create Firestore user document
    await setDoc(doc(db, "users", user.uid), {
      name: name,
      email: email,
      role: role,
      created_time: serverTimestamp()
    });

    alert("User added successfully");
    form.reset();
    loadUsers();

  } catch (error) {
    console.error("Error adding user:", error);
    alert(error.message);
  }
});

// 🔹 Load users list
async function loadUsers() {
  usersTable.innerHTML = "";
  const snapshot = await getDocs(collection(db, "users"));

  let counter = 1;

  snapshot.forEach((doc) => {
    const data = doc.data();

    usersTable.innerHTML += `
      <tr>
        <td>${counter}</td>
        <td>${data.name || "-"}</td>
        <td>${data.email}</td>
        <td>
          <span class="badge ${data.role}">
            ${data.role}
          </span>
        </td>
        <td>-</td>
      </tr>
    `;
    counter++;
  });
}

// 🔹 Run on page load
loadUsers();
