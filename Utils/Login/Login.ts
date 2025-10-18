import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../src/app/firebase";

export async function loginUser(email: string, password: string) {
  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );
    console.log("Logged in user:", userCredential.user);
  } catch (error: any) {
    console.error("Login error:", error.message);
  }
}
