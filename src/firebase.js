import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyD6oz5mZK8CVMjPglLUiea4bbi3N3n-yWg",
  authDomain: "college-event-hub-c0de6.firebaseapp.com",
  projectId: "college-event-hub-c0de6",
  storageBucket: "college-event-hub-c0de6.firebasestorage.app",
  messagingSenderId: "305254025069",
  appId: "1:305254025069:web:0f5619d6d956276a767c64"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);