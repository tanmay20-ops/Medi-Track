import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter, Stack } from 'expo-router'; // <--- 1. Import Stack
import { Ionicons } from '@expo/vector-icons';
import { Colors } from './constants/colors';

// Dummy Data
const INITIAL_NOTIFICATIONS = [
  { id: '1', title: 'Order Confirmed', message: 'Your order for Paracetamol has been placed successfully.', time: '2 mins ago', read: false, icon: 'checkmark-circle' },
  { id: '2', title: 'Price Drop Alert', message: 'Vitamin C supplements are now 10% off at City Pharmacy.', time: '1 hour ago', read: false, icon: 'pricetag' },
  { id: '3', title: 'Welcome to Medi-Track!', message: 'Thanks for joining. Start searching for medicines near you.', time: '1 day ago', read: true, icon: 'heart' },
];

export default function NotificationsScreen() {
  const router = useRouter();
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  const handleClearAll = () => {
    setNotifications([]);
  };

  return (
    <View style={styles.container}>
      {/* 2. ADD THIS LINE: This hides the System Back Button */}
      <Stack.Screen options={{ headerShown: false }} />

      {/* Custom Header with YOUR Custom Back Button */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color={Colors.accent} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Notifications</Text>
        <TouchableOpacity onPress={handleClearAll}>
          <Text style={styles.clearText}>Clear All</Text>
        </TouchableOpacity>
      </View>

      {/* List */}
      <FlatList
        data={notifications}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 20 }}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Ionicons name="notifications-off-outline" size={50} color={Colors.textSecondary} />
            <Text style={styles.emptyText}>No new notifications</Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={[styles.card, { backgroundColor: item.read ? Colors.background : Colors.card }]}>
            <View style={[styles.iconBox, { backgroundColor: item.read ? '#ddd' : Colors.secondary }]}>
              <Ionicons name={item.icon as any} size={24} color={item.read ? '#666' : Colors.primary} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.message}>{item.message}</Text>
              <Text style={styles.time}>{item.time}</Text>
            </View>
            {!item.read && <View style={styles.dot} />}
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, paddingTop: 50 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 20, marginBottom: 10 },
  backButton: { padding: 5 },
  headerTitle: { fontSize: 20, fontWeight: 'bold', color: Colors.accent },
  clearText: { color: Colors.primary, fontWeight: '600' },
  
  card: { flexDirection: 'row', padding: 15, borderRadius: 15, marginBottom: 10, alignItems: 'center', backgroundColor: 'white', elevation: 2 },
  iconBox: { width: 50, height: 50, borderRadius: 25, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  title: { fontWeight: 'bold', fontSize: 16, color: Colors.accent, marginBottom: 2 },
  message: { color: Colors.textSecondary, fontSize: 13, marginBottom: 5 },
  time: { color: '#999', fontSize: 11 },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: Colors.error, position: 'absolute', top: 15, right: 15 },
  
  emptyContainer: { alignItems: 'center', marginTop: 100 },
  emptyText: { marginTop: 10, color: Colors.textSecondary }
});