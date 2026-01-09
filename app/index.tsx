import React, { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, StyleSheet, Image } from 'react-native';
import { useRouter, useRootNavigationState } from 'expo-router';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '../firebaseConfig'; // Use the exported auth instance

export default function SplashScreen() {
  const router = useRouter();
  const rootNavigationState = useRootNavigationState();
  const [isNavigationReady, setIsNavigationReady] = useState(false);

  // 1. Check if Navigation System is ready
  useEffect(() => {
    if (rootNavigationState?.key) {
      setIsNavigationReady(true);
    }
  }, [rootNavigationState]);

  // 2. Main Logic: Wait for Nav Ready -> Wait 1.5s -> Check Auth -> Navigate
  useEffect(() => {
    if (!isNavigationReady) return;

    console.log("--- SPLASH SCREEN STARTED ---");

    // We use a timeout to ensure the logo is visible for at least 1.5 seconds
    const timer = setTimeout(() => {
        
      const unsubscribe = onAuthStateChanged(auth, (user) => {
        if (user) {
          console.log("User logged in -> Going Home");
          router.replace('/(tabs)'); 
        } else {
          console.log("No user -> Going to Login");
          router.replace('/login');
        }
      });

      return () => unsubscribe(); // Cleanup listener

    }, 1500); // 1.5 Second Delay

    return () => clearTimeout(timer); // Cleanup timer if component unmounts
  }, [isNavigationReady]);

  return (
    <View style={styles.container}>
      <View style={styles.logoContainer}>
        {/* Ensure 'logo.png' exists in assets/images/ */}
        <Image 
          source={require('../assets/images/logo.png')} 
          style={styles.logoImage}
          resizeMode="contain" 
        />
        <Text style={styles.title}>Medi-Track</Text>
      </View>
      
      <ActivityIndicator size="large" color="#00a6a6" style={{ marginTop: 20 }} />
      <Text style={styles.loadingText}>Loading...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  logoContainer: { alignItems: 'center', marginBottom: 20 },
  logoImage: {
    width: 120,
    height: 120,
    marginBottom: 10,
  },
  title: { fontSize: 32, fontWeight: 'bold', color: '#333' },
  loadingText: { marginTop: 15, color: '#666' },
});