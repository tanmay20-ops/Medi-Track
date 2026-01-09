import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking, ScrollView, Alert } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { Colors } from './constants/colors';
import { Ionicons } from '@expo/vector-icons';
// IMPORT THE NEW STORE
import { addToCart, getCart, subscribe } from './store/cartStore';

const STORE_INVENTORY = [
  { id: '101', name: 'Dolo 650', dosage: '650mg', price: 30, type: 'Tablet' },
  { id: '102', name: 'Benadryl', dosage: '100ml', price: 110, type: 'Syrup' },
  { id: '103', name: 'Vitamin C', dosage: '500mg', price: 80, type: 'Tablet' },
  { id: '104', name: 'Digene', dosage: '200ml', price: 140, type: 'Syrup' },
  { id: '105', name: 'N95 Mask', dosage: '1 pc', price: 40, type: 'Equipment' },
];

export default function StoreDetailsScreen() {
  const params = useLocalSearchParams();
  const router = useRouter();
  const item = typeof params.data === 'string' ? JSON.parse(params.data) : null;

  // Real Cart Count State
  const [cartCount, setCartCount] = useState(getCart().length);
  const [addedItems, setAddedItems] = useState<string[]>([]);

  // Listen for cart changes (Live Update)
  useEffect(() => {
    const unsubscribe = subscribe(() => {
      setCartCount(getCart().reduce((sum, item) => sum + item.quantity, 0));
    });
    return unsubscribe;
  }, []);

  const handleAddToCart = (id: string, name: string, price: number, dosage: string) => {
    // Call the global store
    addToCart({ id, name, price, quantity: 1, dosage });
    
    // Update local UI
    setAddedItems((prev) => [...prev, id]);
  };

  if (!item) return <View><Text>Error: No data found</Text></View>;

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Store Details</Text>
        
        {/* Cart Icon (Now shows REAL count) */}
        <TouchableOpacity onPress={() => router.push('/(tabs)/cart')} style={styles.cartIcon}>
          <Ionicons name="cart-outline" size={28} color="white" />
          {cartCount > 0 && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{cartCount}</Text>
            </View>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        
        {/* STORE INFO CARD */}
        <View style={styles.storeCard}>
          <View style={styles.storeHeaderRow}>
            <View style={styles.storeIcon}>
              <Ionicons name="business" size={30} color={Colors.primary} />
            </View>
            <View style={{flex: 1}}>
               <Text style={styles.storeName}>{item.store.storeName}</Text>
               <Text style={styles.storeAddress}>📍 Pune, Maharashtra</Text> 
               <Text style={styles.openTag}>Open Now • Closes 10 PM</Text>
            </View>
          </View>
          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.callBtn} onPress={() => Linking.openURL(`tel:${item.store.contactNumber}`)}>
               <Ionicons name="call" size={18} color="white" style={{marginRight: 8}} />
               <Text style={styles.btnText}>Call Now</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.mapBtn} onPress={() => Linking.openURL(`http://maps.google.com/?q=$${item.store.location.latitude},${item.store.location.longitude}`)}>
               <Ionicons name="navigate" size={18} color={Colors.primary} style={{marginRight: 8}} />
               <Text style={{color: Colors.primary, fontWeight: 'bold'}}>Directions</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* SEARCHED ITEM */}
        <Text style={styles.sectionTitle}>Searched Item</Text>
        <View style={styles.highlightCard}>
           <View style={{flex: 1}}>
             <Text style={styles.medName}>{item.medicine.name}</Text>
             <Text style={styles.medDose}>{item.medicine.dosage}</Text>
             <Text style={styles.medPrice}>₹{item.medicine.price}</Text>
           </View>
           <TouchableOpacity 
             style={[styles.addBtn, addedItems.includes(item.id) && styles.addedBtn]}
             onPress={() => handleAddToCart(item.id, item.medicine.name, item.medicine.price, item.medicine.dosage)}
           >
             <Text style={styles.addBtnText}>
               {addedItems.includes(item.id) ? "Added ✓" : "ADD +"}
             </Text>
           </TouchableOpacity>
        </View>

        {/* INVENTORY LIST */}
        <Text style={styles.sectionTitle}>Also Available Here</Text>
        {STORE_INVENTORY.map((med) => (
          <View key={med.id} style={styles.inventoryItem}>
             <View style={styles.medIconBox}>
                <Ionicons name="flask-outline" size={20} color={Colors.textSecondary} />
             </View>
             <View style={{flex: 1}}>
                <Text style={styles.invName}>{med.name}</Text>
                <Text style={styles.invDetail}>{med.type} • {med.dosage}</Text>
                <Text style={styles.invPrice}>₹{med.price}</Text>
             </View>
             <TouchableOpacity 
               style={[styles.smallAddBtn, addedItems.includes(med.id) && styles.addedBtn]}
               onPress={() => handleAddToCart(med.id, med.name, med.price, med.dosage)}
             >
               <Text style={[styles.smallAddText, addedItems.includes(med.id) && {color: 'white'}]}>
                  {addedItems.includes(med.id) ? "✓" : "ADD"}
               </Text>
             </TouchableOpacity>
          </View>
        ))}

      </ScrollView>
    </View>
  );
}

// Keep your existing styles unchanged (copy them from previous or below)
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  header: { backgroundColor: Colors.primary, paddingTop: 50, paddingBottom: 20, paddingHorizontal: 20, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  headerTitle: { color: 'white', fontSize: 20, fontWeight: 'bold' },
  backBtn: { padding: 5 },
  cartIcon: { padding: 5, position: 'relative' },
  badge: { position: 'absolute', top: 0, right: 0, backgroundColor: Colors.error, width: 18, height: 18, borderRadius: 9, justifyContent: 'center', alignItems: 'center', borderWidth: 1, borderColor: 'white' },
  badgeText: { color: 'white', fontSize: 10, fontWeight: 'bold' },
  storeCard: { backgroundColor: 'white', margin: 20, borderRadius: 15, padding: 20, elevation: 4 },
  storeHeaderRow: { flexDirection: 'row', marginBottom: 20 },
  storeIcon: { width: 60, height: 60, backgroundColor: Colors.secondary, borderRadius: 10, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  storeName: { fontSize: 20, fontWeight: 'bold', color: Colors.accent },
  storeAddress: { color: Colors.textSecondary, marginTop: 4 },
  openTag: { color: Colors.success, fontWeight: 'bold', fontSize: 12, marginTop: 4 },
  actionRow: { flexDirection: 'row', gap: 10 },
  callBtn: { flex: 1, backgroundColor: Colors.success, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', padding: 12, borderRadius: 8 },
  mapBtn: { flex: 1, backgroundColor: '#E3F2FD', flexDirection: 'row', justifyContent: 'center', alignItems: 'center', padding: 12, borderRadius: 8 },
  btnText: { color: 'white', fontWeight: 'bold' },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginHorizontal: 20, marginBottom: 10, color: Colors.accent },
  highlightCard: { backgroundColor: '#E0F2F1', marginHorizontal: 20, marginBottom: 25, borderRadius: 12, padding: 15, flexDirection: 'row', alignItems: 'center', borderWidth: 1, borderColor: Colors.primary },
  medName: { fontSize: 18, fontWeight: 'bold', color: Colors.primary },
  medDose: { color: '#555' },
  medPrice: { fontSize: 16, fontWeight: 'bold', marginTop: 5 },
  addBtn: { backgroundColor: Colors.primary, paddingVertical: 8, paddingHorizontal: 20, borderRadius: 20 },
  addBtnText: { color: 'white', fontWeight: 'bold' },
  addedBtn: { backgroundColor: Colors.success },
  inventoryItem: { backgroundColor: 'white', marginHorizontal: 20, marginBottom: 10, borderRadius: 10, padding: 15, flexDirection: 'row', alignItems: 'center', elevation: 2 },
  medIconBox: { width: 40, height: 40, backgroundColor: '#f5f5f5', borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  invName: { fontWeight: 'bold', fontSize: 16, color: '#333' },
  invDetail: { color: '#888', fontSize: 12 },
  invPrice: { fontWeight: 'bold', color: Colors.primary, marginTop: 2 },
  smallAddBtn: { borderWidth: 1, borderColor: Colors.primary, paddingVertical: 6, paddingHorizontal: 15, borderRadius: 6 },
  smallAddText: { color: Colors.primary, fontWeight: 'bold', fontSize: 12 }
});