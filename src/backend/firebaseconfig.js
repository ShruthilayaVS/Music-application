import { initializeApp } from "firebase/app";

// Your web app's Firebase configuration
import { getAuth } from "firebase/auth";

//Database Service from firebase
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDReZEVer3gtKY9vbXcZYCQYVQh8mxFoXY",
  authDomain: "music-application-bb833.firebaseapp.com",
  projectId: "music-application-bb833",
  storageBucket: "music-application-bb833.firebasestorage.app",
  messagingSenderId: "130959821722",
  appId: "1:130959821722:web:c1492d4eb8bd3abfc4c823"
};

// Initialize Firebase
const firebaseApp = initializeApp(firebaseConfig);

export let __AUTH =getAuth(firebaseApp);
export let __DB =getFirestore(firebaseApp);

export default firebaseApp