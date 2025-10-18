import { NextResponse } from "next/server";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase";

export async function GET() {
  try {
    // Reference to your Firestore collection
    const groomerCollection = collection(db, "dogGrooming");
    const snapshot = await getDocs(groomerCollection);

    // Map documents to JSON
    const groomers = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    return NextResponse.json(groomers);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to fetch dog grooming data" },
      { status: 500 }
    );
  }
}
