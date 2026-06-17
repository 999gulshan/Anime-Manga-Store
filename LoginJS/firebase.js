import { initializeApp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "Your_Api_key",
  authDomain: "Your_domain",
  projectId: "gulshan-library",
  storageBucket: "gulshan-library.firebasestorage.app",
  messagingSenderId: "Your sender id",
  appId: "1:565870976354:web:6fe5597a44c4689050a03b",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
