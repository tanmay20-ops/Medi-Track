import React, { useEffect, useState } from 'react';
import { Tabs, useRouter } from 'expo-router';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../../firebaseConfig';
import { View, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

export default function TabLayout() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const { colors } = useTheme(); 

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        // 🔒 If user is not logged in, force them to Login
        router.replace('/login');
      } else {
        setLoading(false);
      }
    });

    return unsubscribe;
  }, [router]);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <Tabs screenOptions={{ 
        headerShown: false, 
        tabBarActiveTintColor: colors.primary,
        tabBarStyle: { 
            backgroundColor: colors.card, 
            borderTopColor: colors.border,
            height: 60, // Slight height increase for better touch area
            paddingBottom: 10
        } 
    }}>
      {/* 1. HOME */}
      <Tabs.Screen 
        name="index" 
        options={{ 
          title: 'Home',
          tabBarIcon: ({ color }) => <Ionicons name="home" size={24} color={color} />
        }} 
      />

      {/* 2. EXPLORE */}
      <Tabs.Screen 
        name="explore" 
        options={{ 
          title: 'Explore',
          tabBarIcon: ({ color }) => <Ionicons name="map" size={24} color={color} />
        }} 
      />

      {/* 3. CART (Added Here) */}
      <Tabs.Screen 
        name="cart" 
        options={{ 
          title: 'Cart',
          tabBarIcon: ({ color }) => <Ionicons name="cart" size={24} color={color} />
        }} 
      />

      {/* 4. PROFILE (Moved to End) */}
      <Tabs.Screen 
        name="profile" 
        options={{ 
          title: 'Profile',
          tabBarIcon: ({ color }) => <Ionicons name="person" size={24} color={color} />
        }} 
      />
    </Tabs>
  );
}