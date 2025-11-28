document.addEventListener("DOMContentLoaded", () => {
  // Initialize users in localStorage if not exists
  initializeUsers();

  // Detect form type
  const loginForm = document.getElementById("loginForm");
  const signupForm = document.getElementById("signup-form");

  if (loginForm) {
    initLoginForm(loginForm);
  }

  if (signupForm) {
    initSignupForm(signupForm);
  }
});

// Initialize default users in localStorage
function initializeUsers() {
  let users = localStorage.getItem("users");

  if (!users) {
    // Initialize with all default users including admin
    const defaultUsers = [
      {
        username: "admin",
        email: "admin@gmail.com",
        password: "admin123",
        role: "admin",
      },
      {
        username: "demo",
        email: "demo@example.com",
        password: "password123",
        role: "user",
      },
      {
        username: "john_doe",
        email: "john@example.com",
        password: "secure123",
        role: "user",
      },
      {
        username: "jane_smith",
        email: "jane@example.com",
        password: "mypass456",
        role: "user",
      },
    ];
    localStorage.setItem("users", JSON.stringify(defaultUsers));
  } else {
    // Check if admin already exists, if not add it
    const usersList = JSON.parse(users);
    const adminExists = usersList.some((u) => u.email === "admin@gmail.com");

    if (!adminExists) {
      usersList.unshift({
        username: "admin",
        email: "admin@gmail.com",
        password: "admin123",
        role: "admin",
      });
      localStorage.setItem("users", JSON.stringify(usersList));
    }
  }
}

// Get all users from localStorage
function getUsers() {
  const users = localStorage.getItem("users");
  return users ? JSON.parse(users) : [];
}

// Save users to localStorage
function saveUsers(users) {
  localStorage.setItem("users", JSON.stringify(users));
}

function initLoginForm(form) {
  const email =
    form.querySelector("#email") || form.querySelector('input[type="email"]');
  const pwd =
    form.querySelector("#pwd") || form.querySelector('input[type="password"]');
  const msgContainer =
    document.getElementById("formMessage") || createMsgContainer(form);
  const demoBtn = document.getElementById("demoBtn");

  function setAlert(html, type = "info") {
    msgContainer.innerHTML = `<div class="alert alert-${type} mb-0" role="alert">${html}</div>`;
  }

  function clearAlert() {
    msgContainer.innerHTML = "";
  }

  function markInvalid(el) {
    if (!el) return;
    el.classList.add("is-invalid");
  }

  function clearInvalid(el) {
    if (!el) return;
    el.classList.remove("is-invalid");
  }

  function handleSubmit(event) {
    event.preventDefault();
    clearAlert();

    Array.from(form.elements).forEach((el) => {
      if (el.classList) el.classList.remove("is-invalid");
    });

    if (!form.checkValidity()) {
      Array.from(form.elements).forEach((el) => {
        if (el.willValidate && !el.checkValidity()) markInvalid(el);
      });
      form.reportValidity();
      setAlert("Please fix the highlighted fields and try again.", "danger");
      return;
    }

    const submitBtn = form.querySelector('[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;

    try {
      const emailVal = email.value.trim();
      const pwdVal = pwd.value;

      // Get users from localStorage
      const users = getUsers();
      const user = users.find((u) => u.email === emailVal);

      if (!user) {
        setAlert("❌ Invalid email or password", "danger");
        markInvalid(email);
        if (submitBtn) submitBtn.disabled = false;
        return;
      }

      if (user.password !== pwdVal) {
        setAlert("❌ Invalid email or password", "danger");
        markInvalid(pwd);
        if (submitBtn) submitBtn.disabled = false;
        return;
      }

      // Login successful
      localStorage.setItem(
        "currentUser",
        JSON.stringify({
          username: user.username,
          email: user.email,
          role: user.role || "user",
        })
      );
      setAlert("✓ Login successful! Redirecting...", "success");

      setTimeout(() => {
        // Redirect to admin page if admin, otherwise dashboard
        if (user.email === "admin@gmail.com") {
          window.location.href = "admin.html";
        } else {
          window.location.href = "dashboard.html";
        }
      }, 1000);
    } catch (err) {
      console.error(err);
      setAlert("Login failed: " + (err.message || "Unknown error"), "danger");
      if (submitBtn) submitBtn.disabled = false;
    }
  }

  form.addEventListener("submit", handleSubmit);

  if (demoBtn) {
    demoBtn.addEventListener("click", (e) => {
      e.preventDefault();
      if (email) email.value = "demo@example.com";
      if (pwd) pwd.value = "password123";
      clearAlert();
      clearInvalid(email);
      clearInvalid(pwd);
    });
  }

  Array.from(form.querySelectorAll("input,textarea")).forEach((el) => {
    el.addEventListener("input", () => {
      if (el.checkValidity()) clearInvalid(el);
    });
  });
}

function initSignupForm(form) {
  const username =
    form.querySelector("#username") || form.querySelector('input[type="text"]');
  const email =
    form.querySelector("#email") || form.querySelector('input[type="email"]');
  const password =
    form.querySelector("#password") ||
    form.querySelector('input[type="password"]');
  const msgContainer =
    document.getElementById("signup-message") || createMsgContainer(form);

  function setAlert(html, type = "info") {
    msgContainer.innerHTML = `<div class="alert alert-${type} mb-0" role="alert">${html}</div>`;
  }

  function clearAlert() {
    msgContainer.innerHTML = "";
  }

  function markInvalid(el) {
    if (!el) return;
    el.classList.add("is-invalid");
  }

  function clearInvalid(el) {
    if (!el) return;
    el.classList.remove("is-invalid");
  }

  function handleSubmit(event) {
    event.preventDefault();
    clearAlert();

    Array.from(form.elements).forEach((el) => {
      if (el.classList) el.classList.remove("is-invalid");
    });

    // Basic validation
    if (!username || !username.value.trim()) {
      markInvalid(username);
      setAlert("Username is required", "danger");
      return;
    }
    if (!email || !email.value) {
      markInvalid(email);
      setAlert("Email is required", "danger");
      return;
    }
    if (!password || password.value.length < 6) {
      markInvalid(password);
      setAlert("Password must be at least 6 characters", "danger");
      return;
    }

    const submitBtn = form.querySelector('[type="submit"]');
    if (submitBtn) submitBtn.disabled = true;

    try {
      const emailVal = email.value.trim();
      const usernameVal = username.value.trim();
      const passwordVal = password.value;

      // Get users from localStorage
      const users = getUsers();

      // Check if email already exists
      if (users.some((u) => u.email === emailVal)) {
        setAlert("❌ Email already registered", "danger");
        markInvalid(email);
        if (submitBtn) submitBtn.disabled = false;
        return;
      }

      // Add new user
      users.push({
        username: usernameVal,
        email: emailVal,
        password: passwordVal,
      });

      // Save to localStorage
      saveUsers(users);
      console.log(`New user registered: ${emailVal}`);

      setAlert("✓ Registration successful! Redirecting to login...", "success");

      setTimeout(() => {
        window.location.href = "index.html";
      }, 1500);
    } catch (err) {
      console.error(err);
      setAlert("Signup failed: " + (err.message || "Unknown error"), "danger");
      if (submitBtn) submitBtn.disabled = false;
    }
  }

  form.addEventListener("submit", handleSubmit);

  Array.from(form.querySelectorAll("input,textarea")).forEach((el) => {
    el.addEventListener("input", () => {
      clearInvalid(el);
    });
  });
}

function createMsgContainer(form) {
  const d = document.createElement("div");
  d.id = "formMessage";
  d.className = "mt-3";
  form.appendChild(d);
  return d;
}
