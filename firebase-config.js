
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyC_5m_wNWbIWB7FhUjqG_y4nfv2SHbIsKc",
  authDomain: "brazah-funeral-management.firebaseapp.com",
  projectId: "brazah-funeral-management",
  storageBucket: "brazah-funeral-management.firebasestorage.app",
  messagingSenderId: "964008787078",
  appId: "1:964008787078:web:99fde684f93c67839ca507",
  measurementId: "G-ECG1PT5HQ6"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
