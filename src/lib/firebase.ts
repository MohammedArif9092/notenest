import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCixnbxkQ6CFD9h06oki9JJDnOmLGuz4tQ",
  authDomain: "notenest-cf00f.firebaseapp.com",
  projectId: "notenest-cf00f",
  storageBucket: "notenest-cf00f.firebasestorage.app",
  messagingSenderId: "30416144265",
  appId: "1:30416144265:web:5a26289ea49681ca430358"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export {db};