const user = JSON.parse(localStorage.getItem("user"));
const userId = user?.id;

let allRequests = [];
let sortAscending = false;

// ================= CREATE REQUEST =================
function submitRequest() {
  fetch("http://localhost:9090/api/requests/create", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: document.getElementById("title").value,
      description: document.getElementById("description").value,
      type: document.getElementById("type").value,
      status: "SUBMITTED",
      user: { id: userId }
    })
  })
    .then(res => res.json())
    .then(() => {
      loadMyRequests();

      document.getElementById("title").value = "";
      document.getElementById("description").value = "";
    })
    .catch(err => console.error("Error creating request:", err));
}

// ================= LOAD REQUESTS =================
function loadMyRequests() {
  fetch("/api/requests/user/" + userId)
    .then(res => res.json())
    .then(data => {
      allRequests = data || [];
      applyFilterAndSort();
    })
    .catch(err => console.error("Error loading requests:", err));
}

// ================= RENDER TABLE =================
function renderTable(data) {
  const table = document.getElementById("requestTable");
  table.innerHTML = "";

  const emptyMsg = document.getElementById("emptyMsg");

  if (!data || data.length === 0) {
    emptyMsg.style.display = "block";
    return;
  } else {
    emptyMsg.style.display = "none";
  }

  data.forEach(r => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${r.title || ""}</td>
      <td>${r.type || ""}</td>
      <td>
        <span class="status-badge ${r.status ? r.status.toLowerCase() : ""}">
          ${r.status || ""}
        </span>
      </td>
      <td>${r.createdAt ? r.createdAt.substring(0,10) : ""}</td>
      <td>
        <button class="btn secondary viewBtn">View</button>
      </td>
    `;

    table.appendChild(row);

    row.querySelector(".viewBtn").addEventListener("click", () => {
      showRemarks(r.remarks || "No remarks");
    });
  });
}

// ================= FILTER + SORT (MAIN LOGIC) =================
function applyFilterAndSort() {

  const keyword = document
    .getElementById("searchBox")
    .value
    .toLowerCase()
    .trim();

  const statusValue = document
    .getElementById("statusFilter")
    .value
    .toLowerCase();

  const filtered = allRequests.filter(r => {

    const title = (r.title || "").toLowerCase().trim();
    const status = (r.status || "").toLowerCase().trim();

    const matchTitle = title.includes(keyword);

    const matchStatus =
      statusValue === "all" ||
      status === statusValue.toLowerCase();

    return matchTitle && matchStatus;
  });

  // ===== SORT BY DATE =====
  filtered.sort((a, b) => {
    const dateA = new Date(a.createdAt);
    const dateB = new Date(b.createdAt);

    return sortAscending ? dateA - dateB : dateB - dateA;
  });

  renderTable(filtered);
}

// ================= SORT BUTTON =================
function sortByDate() {
  sortAscending = !sortAscending;
  applyFilterAndSort();

  const sortBtn = document.getElementById("sortBtn");
  if (sortBtn) {
    sortBtn.innerText = "Sort by Date";
  }
}

// ================= REMARKS MODAL =================
function showRemarks(text) {
  document.getElementById("remarksText").innerText = text;
  document.getElementById("remarksModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("remarksModal").style.display = "none";
}

// ================= LOGOUT =================
function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}

// ================= INITIALIZE =================
document.addEventListener("DOMContentLoaded", () => {

  loadMyRequests();

  document.getElementById("submitBtn")
    .addEventListener("click", submitRequest);

  document.getElementById("searchBox")
    .addEventListener("keyup", applyFilterAndSort);

  document.getElementById("statusFilter")
    .addEventListener("change", applyFilterAndSort);

  document.getElementById("sortBtn")
    .addEventListener("click", sortByDate);

  document.getElementById("logoutBtn")
    .addEventListener("click", logout);

  document
    .querySelector("#remarksModal .btn")
    .addEventListener("click", closeModal);

  document.getElementById("sortBtn").innerText = "Sort by Date";
});
