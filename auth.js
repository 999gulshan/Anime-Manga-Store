import { auth } from "./LoginJS/firebase.js";
import {
  onAuthStateChanged,
  signOut,
} from "https://www.gstatic.com/firebasejs/12.14.0/firebase-auth.js";

console.log("AUTH JS LOADED");

onAuthStateChanged(auth, (user) => {
  console.log("AUTH STATE:", user);

  const logoutBtn = document.getElementById("logoutBtn");

  // ❌ NOT logged in → block access + redirect
  if (!user) {
    window.location.replace("index.html");
    return;
  }

  // ✅ logged in → show logout button
  if (logoutBtn) {
    logoutBtn.classList.remove("hidden");

    logoutBtn.onclick = async () => {
      await signOut(auth);
      window.location.replace("index.html");
    };
  }
});
