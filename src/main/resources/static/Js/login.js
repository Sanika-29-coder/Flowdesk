console.log("login.js loaded");

function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  fetch("http://localhost:9090/api/auth/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      email: email,
      password: password
    })
  })
  .then(res => {
    console.log("Status:", res.status);
    return res.json();
  })
  .then(data => {
    console.log("Response:", data);

    if (!data.role) {
      document.getElementById("error").innerText = "Invalid login";
      return;
    }

    localStorage.setItem("user", JSON.stringify(data));

    if (data.role === "EMPLOYEE") {
      window.location.href = "employee-dashboard.html";
    } else {
      window.location.href = "manager-dashboard.html";
    }
  })
  .catch(err => {
    console.error(err);
    document.getElementById("error").innerText = "Login failed";
  });
}
