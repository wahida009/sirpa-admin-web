// dashboard.js
import { db } from "./firebase.js";
import {
  collection,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const totalEl = document.getElementById("totalActivities");
const pendingEl = document.getElementById("pendingCount");
const progressEl = document.getElementById("progressCount");
const completedEl = document.getElementById("completedCount");
const delayedEl = document.getElementById("delayedCount");

async function loadDashboardStats() {
  const snapshot = await getDocs(collection(db, "activities"));

  let total = 0;
  let pending = 0;
  let progress = 0;
  let completed = 0;
  let delayed = 0;

  snapshot.forEach((doc) => {
    total++;
    const status = doc.data().status;

    if (status === "Pending") pending++;
    else if (status === "In Progress") progress++;
    else if (status === "Completed") completed++;
    else if (status === "Delayed") delayed++;
  });

  totalEl.textContent = total;
  pendingEl.textContent = pending;
  progressEl.textContent = progress;
  completedEl.textContent = completed;
  delayedEl.textContent = delayed;
}

loadDashboardStats();
