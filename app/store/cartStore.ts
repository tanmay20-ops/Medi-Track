// store/cartStore.ts

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  dosage: string;
}

// In-memory cart state (Resets when app closes)
let cart: CartItem[] = [];
let listeners: (() => void)[] = [];

// 1. ADD ITEM
export const addToCart = (item: CartItem) => {
  const existingItem = cart.find((i) => i.id === item.id);

  if (existingItem) {
    // If item exists, just increase quantity
    existingItem.quantity += item.quantity;
  } else {
    // If new, add to cart
    cart.push(item);
  }
  notifyListeners();
};

// 2. REMOVE ITEM
export const removeFromCart = (id: string) => {
  cart = cart.filter((item) => item.id !== id);
  notifyListeners();
};

// 3. GET CART
export const getCart = () => cart;

// 4. CLEAR CART (After order placed)
export const clearCart = () => {
  cart = [];
  notifyListeners();
};

// 5. LISTENER SYSTEM (Auto-updates screens)
export const subscribe = (listener: () => void) => {
  listeners.push(listener);
  return () => {
    listeners = listeners.filter((l) => l !== listener);
  };
};

const notifyListeners = () => listeners.forEach((l) => l());