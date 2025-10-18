import { signOut } from "firebase/auth";
import { auth } from "../../src/app/firebase";

export async function logoutUser() {
  try {
    await signOut(auth);
    console.log("User signed out successfully");
  } catch (error: any) {
    console.error("Error signing out:", error.message);
  }
}
