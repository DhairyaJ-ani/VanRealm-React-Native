import { db, plantsCollection } from "../constants/firebase";
import { plants } from "../constants/plants";
import { doc, setDoc } from "firebase/firestore";


 // Helper to upload existing hardcoded plants to Firestore.

export async function migratePlantsToFirestore() {
  console.log("Starting plant migration...");
  try {
    for (const plant of plants) {
      const docRef = doc(plantsCollection, plant.id);
      await setDoc(docRef, plant, { merge: true });
      console.log(`Uploaded: ${plant.name}`);
    }
    console.log("Migration complete!");
  } catch (error) {
    console.error("Migration failed:", error);
  }
}
