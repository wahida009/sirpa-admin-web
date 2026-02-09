import { db } from "./firebase.js";
import {
  collection,
  getDocs
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const tableBody = document.getElementById("activitiesTable");

// Convert Firestore Timestamp → DD/MM/YYYY
function formatDate(timestamp) {
  if (!timestamp) return "-";
  const date = timestamp.toDate();
  return date.toLocaleDateString("en-GB");
}

// Load activities
async function loadActivities() {
  tableBody.innerHTML = "";

  const snapshot = await getDocs(collection(db, "activities"));
  let counter = 1;

  snapshot.forEach((doc) => {
    const data = doc.data();

    let statusClass = "pending";
    if (data.status === "In Progress") statusClass = "progress";
    if (data.status === "Completed") statusClass = "completed";

    const row = `
      <tr>
        <td>${counter}</td>
        <td>${data.title || "-"}</td>
        <td>${data.category || "-"}</td>
        <td>${data.assigned_to || "-"}</td>
        <td>${formatDate(data.due_date)}</td>
        <td>
          <span class="status ${statusClass}">
            ${data.status || "Pending"}
          </span>
        </td>
      </tr>
    `;

    tableBody.innerHTML += row;
    counter++;
  });
}

loadActivities();

