import {
  collection,
  doc,
  getDoc,
  getDocs,
  updateDoc,
  addDoc,
  query,
  orderBy,
  limit,
  startAfter,
  getCountFromServer,
  Timestamp,
} from "firebase/firestore";
import { db } from "../firebase.config";

// Function to count documents efficiently
export const getCollectionCount = async (collectionName) => {
  try {
    const q = query(collection(db, collectionName));
    const snapshot = await getCountFromServer(q); // Efficient count query
    return snapshot.data().count;
  } catch (error) {
    console.error(`Error counting ${collectionName}:`, error);
    return 0;
  }
};

// Function to retrieve data from Firestore
export const retrieveFromDatabase = async (collectionName, docId = null) => {
  try {
    if (docId) {
      const docRef = doc(db, collectionName, docId);
      const docSnap = await getDoc(docRef);
      return docSnap.exists() ? docSnap.data() : null;
    } else {
      const querySnapshot = await getDocs(collection(db, collectionName));
      return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    }
  } catch (error) {
    console.error("Error retrieving data:", error);
  }
};

// Function to update data in Firestore
export const updateToDatabase = async (collectionName, docId, updatedData) => {
  try {
    const docRef = doc(db, collectionName, docId);
    await updateDoc(docRef, updatedData);
    return true;
  } catch (error) {
    console.error("Error updating data:", error);
    return false;
  }
};

// Function to store data in Firestore
export const storeToDatabase = async (collectionName, data) => {
  try {
    await addDoc(collection(db, collectionName), data);
    return true;
  } catch (error) {
    console.error("Error storing data:", error);
    return false;
  }
};

// Retrieve paginated data from Firestore
export const retrievePaginatedData = async (
  collectionName,
  perPage,
  lastVisibleDoc = null
) => {
  try {
    let q;
    if (lastVisibleDoc) {
      q = query(
        collection(db, collectionName),
        // orderBy("createdAt", "desc"),
        startAfter(lastVisibleDoc),
        limit(perPage)
      );
    } else {
      q = query(
        collection(db, collectionName),
        // orderBy("createdAt", "desc"),
        limit(perPage)
      );
    }

    const querySnapshot = await getDocs(q);
    const data = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    const lastDoc = querySnapshot.docs[querySnapshot.docs.length - 1]; // Store last document for next pagination

    return { data, lastDoc };
  } catch (error) {
    console.error("Error retrieving paginated data:", error);
    return { data: [], lastDoc: null };
  }
};

export const updateCreatedAtForAstrologers = async () => {
  try {
    const astrologersRef = collection(db, "users");
    const querySnapshot = await getDocs(astrologersRef);
    
    const updates = querySnapshot.docs.map(async (astrologerDoc) => {
      const astrologerData = astrologerDoc.data();

      if (!astrologerData.createdAt) { // ✅ Only update if 'createdAt' is missing
        const astrologerRef = doc(db, "users", astrologerDoc.id);
        await updateDoc(astrologerRef, {
          createdAt: Timestamp.now() // 🔥 Adds Firestore Timestamp
        });
        console.log(`Updated astrologer ${astrologerDoc.id} with createdAt`);
      }
    });

    await Promise.all(updates); // Ensure all updates complete
    console.log("✅ Finished updating all astrologers.");
  } catch (error) {
    console.error("❌ Error updating astrologers:", error);
  }
};