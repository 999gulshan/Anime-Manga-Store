let isLoggingIn = false;
let isSigningUp = false;

import { auth, db } from "./firebase.js";

import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-auth.js";

import {
  doc,
  setDoc,
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-firestore.js";

// text show as error or success

function showToast(message, type = "success") {
  const toast = document.getElementById("toast");

  toast.textContent = message;
  toast.classList.remove("hidden");

  // color based on type
  toast.style.background = type === "success" ? "#22c55e" : "#ef4444"; // green / red

  setTimeout(() => {
    toast.classList.add("hidden");
  }, 3500);
}

// end of text

// error handler

function getAuthErrorMessage(code) {
  switch (code) {
    case "auth/invalid-email":
      return "⚠️ Please enter a valid email address";

    case "auth/user-not-found":
      return "❌ No account found with this email";

    case "auth/wrong-password":
      return "❌ Incorrect password";

    case "auth/email-already-in-use":
      return "⚠️ Email already registered";

    case "auth/weak-password":
      return "⚠️ Password should be at least 6 characters";

    case "auth/too-many-requests":
      return "⚠️ Too many attempts. Try again later";

    default:
      return "Something went wrong. Please try again";
  }
}

// elements
const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");
const forgotSection = document.getElementById("forgotSection");

const forgotPassword = document.getElementById("forgotPassword");
const backToLogin = document.getElementById("backToLogin");
const sendOtpBtn = document.getElementById("sendOtpBtn");
const resetEmail = document.getElementById("resetEmail");

// Reset All UI

function resetAllForms() {
  loginForm.classList.add("hidden");
  signupForm.classList.add("hidden");
  forgotSection.classList.add("hidden");
}

// Tab Switch

function setActive(tab) {
  resetAllForms();

  loginTab.classList.remove("border-yellow-400", "text-yellow-400");
  signupTab.classList.remove("border-yellow-400", "text-yellow-400");

  loginTab.classList.add("border-transparent");
  signupTab.classList.add("border-transparent");

  if (tab === "login") {
    loginForm.classList.remove("hidden");

    loginTab.classList.remove("border-transparent");
    loginTab.classList.add("border-yellow-400", "text-yellow-400");
  }

  if (tab === "signup") {
    signupForm.classList.remove("hidden");

    signupTab.classList.remove("border-transparent");
    signupTab.classList.add("border-yellow-400", "text-yellow-400");
  }
}

/* default */
setActive("login");

loginTab.addEventListener("click", () => setActive("login"));
signupTab.addEventListener("click", () => setActive("signup"));

// Signup

signupForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  // ❌ prevent multiple clicks
  if (isSigningUp) return;
  isSigningUp = true;

  const name = document.getElementById("signupName").value;
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  if (password !== confirmPassword) {
    showToast("Passwords do not match", "error");
    isSigningUp = false;
    return;
  }

  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );

    const user = userCredential.user;

    await setDoc(doc(db, "users", user.uid), {
      name,
      email,
      createdAt: new Date().toISOString(),
    });

    showToast("Account Created Successfully", "success");

    signupForm.reset();
  } catch (error) {
    console.log(error);
    showToast(getAuthErrorMessage(error.code), "error");
  } finally {
    // ✅ always unlock
    isSigningUp = false;
  }
});

// Login

loginForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  // ❌ prevent multiple clicks
  if (isLoggingIn) return;
  isLoggingIn = true;

  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  try {
    await signInWithEmailAndPassword(auth, email, password);

    showToast("Login Successful", "success");

    window.location.replace("home.html");
  } catch (error) {
    console.log(error);
    showToast(getAuthErrorMessage(error.code), "error");
  } finally {
    // ✅
    isLoggingIn = false;
  }
});

// Forgot password

forgotPassword.addEventListener("click", (e) => {
  e.preventDefault();

  resetAllForms();
  forgotSection.classList.remove("hidden");
});

backToLogin.addEventListener("click", () => {
  setActive("login");
});

sendOtpBtn.addEventListener("click", async () => {
  const email = resetEmail.value.trim();

  if (!email) {
    showToast("Enter your email first", "error");
    return;
  }

  try {
    await sendPasswordResetEmail(auth, email);

    showToast("Reset email sent", "success");

    setActive("login");
  } catch (error) {
    console.log(error);
    showToast(getAuthErrorMessage(error.code), "error");
  }
});
