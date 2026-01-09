// types/index.ts

export interface Store {
  id: string;
  storeName: string;
  ownerName: string;
  contactNumber: string;
  isOpen: boolean;
  location: {
    latitude: number;
    longitude: number;
  };
}

export interface Medicine {
  name: string;
  price: number;
  quantity: number;
  expiryDate: string;
  dosage: string;
  prescriptionRequired: boolean;
}

// This combines Store + Medicine for your search results
export interface SearchResult {
  id: string; // the medicine document ID
  storeId: string;
  medicine: Medicine;
  store: Store;
}