import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
// 1. IMPORT STORE & THEME
import { getCart, removeFromCart, clearCart, subscribe } from '../store/cartStore'; // Corrected path
import { useTheme } from '../context/ThemeContext'; // Corrected path

export default function CartScreen() {
  // 2. GET DYNAMIC COLORS
  const { colors, isDark } = useTheme();
  
  const [cartItems, setCartItems] = useState(getCart());
  const router = useRouter();

  // Subscribe to store updates (so cart updates instantly)
  useEffect(() => {
    const unsubscribe = subscribe(() => {
      setCartItems([...getCart()]); 
    });
    return unsubscribe;
  }, []);

  const totalAmount = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    if (cartItems.length === 0) return;
    
    // Simulate placing an order
    Alert.alert(
      "Order Placed!", 
      "Your order has been sent to the pharmacy. You will receive a confirmation shortly.", 
      [
        { 
            text: "OK", 
            onPress: () => {
                clearCart(); // Empty the cart
                router.replace('/(tabs)'); // Go back home
            }
        }
      ]
    );
  };

  return (
    // 3. DYNAMIC BACKGROUND
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      
      {/* HEADER */}
      <View style={[styles.header, { backgroundColor: colors.primary }]}>
        <TouchableOpacity onPress={() => router.back()} style={{ marginRight: 15 }}>
            <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
            <Text style={styles.headerTitle}>My Cart 🛒</Text>
            <Text style={styles.itemCount}>{cartItems.length} Items</Text>
        </View>
      </View>

      {/* LIST */}
      <FlatList
        data={cartItems}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 20, paddingBottom: 250 }}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="cart-outline" size={80} color={colors.textSecondary} />
            <Text style={{ color: colors.textSecondary, marginTop: 10, fontSize: 16 }}>Your cart is empty</Text>
            
            <TouchableOpacity 
              onPress={() => router.push({ pathname: "/(tabs)", params: { autoFocus: "true" } })} 
              style={[styles.startBtn, { borderColor: colors.primary }]}
            >
              <Text style={{ color: colors.primary, fontWeight: 'bold' }}>Start Searching</Text>
            </TouchableOpacity>
          </View>
        }
        renderItem={({ item }) => (
          // 4. DYNAMIC CARD STYLES
          <View style={[styles.cartItem, { backgroundColor: colors.card, shadowColor: colors.textPrimary }]}>
            
            <View style={[styles.iconBox, { backgroundColor: isDark ? '#333' : '#E0F2F1' }]}>
              <Text style={{ fontSize: 24 }}>💊</Text>
            </View>
            
            <View style={{ flex: 1, marginLeft: 15 }}>
              <Text style={[styles.itemName, { color: colors.textPrimary }]}>{item.name}</Text>
              <Text style={[styles.itemDose, { color: colors.textSecondary }]}>{item.dosage} • x{item.quantity}</Text>
              <Text style={[styles.itemPrice, { color: colors.primary }]}>₹{item.price * item.quantity}</Text>
            </View>
            
            <TouchableOpacity onPress={() => removeFromCart(item.id)} style={{ padding: 10 }}>
              <Ionicons name="trash-outline" size={22} color="red" />
            </TouchableOpacity>
          </View>
        )}
      />

      {/* FOOTER (Place Order) */}
      {cartItems.length > 0 && (
        <View style={[styles.footer, { backgroundColor: colors.card, shadowColor: colors.textPrimary }]}>
          <View style={styles.totalRow}>
            <Text style={[styles.totalLabel, { color: colors.textSecondary }]}>Total to Pay</Text>
            <Text style={[styles.totalValue, { color: colors.textPrimary }]}>₹{totalAmount}</Text>
          </View>
          
          <TouchableOpacity 
            style={[styles.checkoutBtn, { backgroundColor: colors.primary }]} 
            onPress={handleCheckout}
            activeOpacity={0.8}
          >
            <Text style={styles.checkoutText}>PLACE ORDER</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { 
    paddingTop: 50, paddingBottom: 20, paddingHorizontal: 20, 
    borderBottomLeftRadius: 20, borderBottomRightRadius: 20, 
    flexDirection: 'row', alignItems: 'center' 
  },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: 'white' },
  itemCount: { color: '#E0F2F1', fontSize: 14 },

  cartItem: {
    flexDirection: 'row', alignItems: 'center',
    padding: 15, borderRadius: 15, marginBottom: 15,
    elevation: 2, shadowOpacity: 0.1, shadowRadius: 5, shadowOffset: { width: 0, height: 2 }
  },
  iconBox: { width: 50, height: 50, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  itemName: { fontSize: 16, fontWeight: 'bold' },
  itemDose: { fontSize: 12, marginTop: 2 },
  itemPrice: { fontWeight: 'bold', marginTop: 5 },

  emptyContainer: { alignItems: 'center', marginTop: 100 },
  startBtn: { 
      marginTop: 20, paddingVertical: 10, paddingHorizontal: 20, 
      borderRadius: 20, borderWidth: 1 
  },

  footer: {
    position: 'absolute', bottom: 20, left: 20, right: 20, // Adjusted bottom position
    padding: 20, borderRadius: 20,
    elevation: 10, shadowOpacity: 0.1, shadowRadius: 10
  },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 },
  totalLabel: { fontSize: 16 },
  totalValue: { fontSize: 20, fontWeight: 'bold' },
  
  checkoutBtn: { padding: 15, borderRadius: 15, alignItems: 'center' },
  checkoutText: { color: 'white', fontWeight: 'bold', fontSize: 16, letterSpacing: 1 }
});