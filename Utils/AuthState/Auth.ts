import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../src/app/firebase";

onAuthStateChanged(auth, (user) => {
  if (user) {
    console.log("User is signed in:", user.email);
  } else {
    console.log("No user signed in");
  }
});
