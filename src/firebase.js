// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {
  getAuth,
  onAuthStateChanged,
  connectAuthEmulator
} from "firebase/auth";
import {
  getFirestore,
  connectFirestoreEmulator
} from "firebase/firestore";
import {
  getStorage,
  connectStorageEmulator
} from "firebase/storage";
import {
  getFunctions,
  connectFunctionsEmulator
} from "firebase/functions";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAofvEzCMKxSzdD0Ahz65IQTqv9LOSClNE",
  authDomain: "edupro-writer.firebaseapp.com",
  databaseURL: "https://edupro-writer-default-rtdb.firebaseio.com",
  projectId: "edupro-writer",
  storageBucket: "edupro-writer.appspot.com",
  messagingSenderId: "214190097975",
  appId: "1:214190097975:web:773f93578af98c2a0661b2",
  measurementId: "G-RZSD5BFZ0T"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Services
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);
const functions = getFunctions(app, "us-central1");

// Connect to emulators in development
if (typeof window !== "undefined" && window.location.hostname === "localhost") {

  console.log("Running on localhost, connecting to emulators...");

  connectAuthEmulator(auth, "http://localhost:9099", { disableWarnings: true });
  connectFirestoreEmulator(db, "localhost", 8784);
  connectStorageEmulator(storage, "localhost", 8777);
  connectFunctionsEmulator(functions, "localhost", 5001);
}

// Export commonly used modules
export { auth, db, storage, functions, onAuthStateChanged };
