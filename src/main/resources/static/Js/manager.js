const manager = JSON.parse(localStorage.getItem("user"));
const managerId = manager.id;
let chartInstance = null;

function loadPending() {

  // 🔹 Load pending requests (for table)
  fetch("http://localhost:9090/api/requests/pending")
    .then(res => res.json())
    .then(data => {
      const table = document.getElementById("pendingTable");
      table.innerHTML = "";

      data.forEach(r => {
        table.innerHTML += `
          <tr>
            <td>${r.user ? r.user.name : '-'}</td>
            <td>${r.title}</td>
            <td>${r.type}</td>
            <td>${r.createdAt ? r.createdAt.split('T')[0] : '-'}</td>
            <td>
              <button class="btn secondary"
                onclick="showRemarks('${(r.remarks || 'No remarks yet').replace(/'/g, "\\'")}')">
                View
              </button>
            </td>
            <td>
              <button class="btn primary" onclick="approve(${r.id})">Approve</button>
              <button class="btn danger" onclick="reject(${r.id})">Reject</button>
            </td>
          </tr>
        `;
      });
    });

  // 🔹 Load ALL requests (for stats)
  fetch("http://localhost:9090/api/requests/all")
    .then(res => res.json())
    .then(allData => {
      updateStats(allData);
    });
}


function animateCount(elementId, finalValue) {
  let current = 0;
  const increment = Math.ceil(finalValue / 30);
  const element = document.getElementById(elementId);

  const counter = setInterval(() => {
    current += increment;

    if (current >= finalValue) {
      element.innerText = finalValue;
      clearInterval(counter);
    } else {
      element.innerText = current;
    }
  }, 30);
}

function updateStats(requests) {

  const total = requests.length;

  const approved = requests.filter(r =>
    r.status && r.status.toLowerCase() === "approved"
  ).length;

  const rejected = requests.filter(r =>
    r.status && r.status.toLowerCase() === "rejected"
  ).length;

  // 🔥 FIXED HERE
  const pending = requests.filter(r =>
    r.status &&
    (
      r.status.toLowerCase() === "pending" ||
      r.status.toLowerCase() === "submitted"
    )
  ).length;

  document.getElementById("totalCount").innerText = total;
  document.getElementById("approvedCount").innerText = approved;
  document.getElementById("rejectedCount").innerText = rejected;
  document.getElementById("pendingCount").innerText = pending; // if you have pending card

  updateChart(approved, rejected, pending);
}


function updateChart(approved, rejected, pending) {

  const ctx = document.getElementById('requestChart').getContext('2d');

  if (chartInstance) {
    chartInstance.destroy();
  }

  const approvedGradient = ctx.createLinearGradient(0, 0, 0, 300);
  approvedGradient.addColorStop(0, "#A8E6CF");   // very light mint
  approvedGradient.addColorStop(1, "#6FCF97");   // soft green

  const rejectedGradient = ctx.createLinearGradient(0, 0, 0, 300);
  rejectedGradient.addColorStop(0, "#FFD6D6");   // light pastel red
  rejectedGradient.addColorStop(1, "#F28B82");   // soft red

  const pendingGradient = ctx.createLinearGradient(0, 0, 0, 300);
  pendingGradient.addColorStop(0, "#D6E4FF");   // very light blue
  pendingGradient.addColorStop(1, "#7EA7FF");   // soft blue
  chartInstance = new Chart(ctx, {
    type: 'pie',
    data: {
      labels: ['Approved', 'Rejected', 'Pending'],
      datasets: [{
        data: [approved, rejected, pending],
        backgroundColor: [
          approvedGradient,
          rejectedGradient,
          pendingGradient
        ],
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            boxWidth: 14,
            padding: 15
          }
        }
      }
    }
  });
}


function approve(id) {
  const remarks = prompt("Enter approval remarks:");
  fetch(`http://localhost:9090/api/requests/review/${id}?status=Approved&managerId=${managerId}&remarks=${remarks}`, {
    method: "PUT"
  }).then(() => loadPending());
}

function reject(id) {
  const remarks = prompt("Enter rejection remarks:");
  fetch(`http://localhost:9090/api/requests/review/${id}?status=Rejected&managerId=${managerId}&remarks=${remarks}`, {
    method: "PUT"
  }).then(() => loadPending());
}

function showRemarks(text) {
  document.getElementById("remarksText").innerText = text;
  document.getElementById("remarksModal").style.display = "flex";
}

function closeModal() {
  document.getElementById("remarksModal").style.display = "none";
}

function logout() {
  localStorage.clear();
  window.location.href = "login.html";
}

loadPending();

setInterval(() => {
  loadPending();
}, 10000); // 10 seconds


