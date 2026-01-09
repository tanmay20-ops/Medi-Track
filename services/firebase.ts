// services/firebase.ts
import { 
  getFirestore, 
  collectionGroup, 
  query, 
  where, 
  getDocs, 
  getDoc,
  DocumentData
} from 'firebase/firestore';
import { app } from '../firebaseConfig'; // Ensure this path points to your config file
import { SearchResult, Store, Medicine } from '../types';

const db = getFirestore(app);

export const searchMedicines = async (medicineName: string): Promise<SearchResult[]> => {
  try {
    const results: SearchResult[] = [];
    
    // 1. Search global 'medicines' collection group
    const medicinesRef = collectionGroup(db, 'medicines');
    const q = query(medicinesRef, where('name', '==', medicineName));
    
    const querySnapshot = await getDocs(q);

    // 2. Loop through findings
    const promises = querySnapshot.docs.map(async (medicineDoc) => {
      const medicineData = medicineDoc.data() as Medicine;
      
      // Get the parent Store document
      // Structure: stores/{storeId}/medicines/{medicineId}
      const storeRef = medicineDoc.ref.parent.parent; 
      
      if (storeRef) {
        const storeSnap = await getDoc(storeRef);
        
        if (storeSnap.exists()) {
          const rawStore = storeSnap.data();
          
          // Convert Firestore GeoPoint to plain numbers to avoid React warnings
          const storeData: Store = {
            id: storeSnap.id,
            storeName: rawStore.storeName,
            ownerName: rawStore.ownerName,
            contactNumber: rawStore.contactNumber,
            isOpen: rawStore.isOpen,
            location: {
              latitude: rawStore.location.latitude,
              longitude: rawStore.location.longitude
            }
          };
          
          results.push({
            id: medicineDoc.id,
            storeId: storeSnap.id,
            medicine: medicineData,
            store: storeData
          });
        }
      }
    });

    await Promise.all(promises);
    return results;

  } catch (error) {
    console.error("Error searching medicines:", error);
    return [];
  }
};