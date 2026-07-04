function setLoginError(id, message) {
  document.getElementById(id).innerText = message;
}

function clearLoginErrors() {
  setLoginError("studentLoginError", "");
  setLoginError("studentRegisterError", "");
  setLoginError("adminLoginError", "");
}

function showStudentRegister() {
  clearLoginErrors();
  document.getElementById("loginRoleToggle").classList.add("hidden");
  document.getElementById("studentLoginBox").classList.add("hidden");
  document.getElementById("adminLoginBox").classList.add("hidden");
  document.getElementById("studentRegisterBox").classList.remove("hidden");
}

function showStudentLogin() {
  clearLoginErrors();
  document.getElementById("loginRoleToggle").classList.remove("hidden");
  document.getElementById("studentRegisterBox").classList.add("hidden");
  document.getElementById("adminLoginBox").classList.add("hidden");
  document.getElementById("studentLoginBox").classList.remove("hidden");
  document.getElementById("studentToggleBtn").className = "rounded-xl bg-sky-500 px-4 py-2 text-white";
  document.getElementById("adminToggleBtn").className = "rounded-xl px-4 py-2 text-slate-400";
}

function showAdminLogin() {
  clearLoginErrors();
  document.getElementById("loginRoleToggle").classList.remove("hidden");
  document.getElementById("studentRegisterBox").classList.add("hidden");
  document.getElementById("studentLoginBox").classList.add("hidden");
  document.getElementById("adminLoginBox").classList.remove("hidden");
  document.getElementById("adminToggleBtn").className = "rounded-xl bg-sky-500 px-4 py-2 text-white";
  document.getElementById("studentToggleBtn").className = "rounded-xl px-4 py-2 text-slate-400";
}

async function studentLogin() {
  clearLoginErrors();

  const email = document.getElementById("studentLoginEmail").value.trim();
  const password = document.getElementById("studentLoginPassword").value.trim();

  const response = await fetch("/api/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      role: "student",
      email: email,
      password: password
    })
  });

  const result = await response.json();

  if (!result.success) {
    setLoginError("studentLoginError", result.message);
    return;
  }

  localStorage.setItem("studentName", result.name);
  localStorage.setItem("studentEmail", result.email);
  localStorage.setItem("activeRole", result.role);

  window.location.href = result.redirect;
}

async function studentRegister() {
  clearLoginErrors();

  const name = document.getElementById("registerName").value.trim();
  const email = document.getElementById("registerEmail").value.trim();
  const password = document.getElementById("registerPassword").value.trim();
  const confirmPassword = document.getElementById("registerConfirmPassword").value.trim();

  const response = await fetch("/api/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      name: name,
      email: email,
      password: password,
      confirmPassword: confirmPassword
    })
  });

  const result = await response.json();

  if (!result.success) {
    setLoginError("studentRegisterError", result.message);
    return;
  }

  localStorage.setItem("studentName", result.name);
  localStorage.setItem("studentEmail", result.email);
  localStorage.setItem("activeRole", result.role);

  window.location.href = result.redirect;
}

async function adminLogin() {
  clearLoginErrors();

  const email = document.getElementById("adminEmail").value.trim();
  const password = document.getElementById("adminPassword").value.trim();

  const response = await fetch("/api/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      role: "admin",
      email: email,
      password: password
    })
  });

  const result = await response.json();

  if (!result.success) {
    setLoginError("adminLoginError", result.message);
    return;
  }

  localStorage.setItem("activeRole", result.role);

  window.location.href = result.redirect;
}
