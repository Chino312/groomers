import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../src/app/firebase";

export async function registerUser(email: string, password: string) {
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );
    console.log("Registered user:", userCredential.user);
  } catch (error: any) {
    console.error("Error registering:", error.message);
  }
}
