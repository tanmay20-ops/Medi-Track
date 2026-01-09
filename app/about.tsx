import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';
import { Stack } from 'expo-router';
import { Colors } from './constants/colors';

export default function AboutScreen() {
  return (
    <ScrollView style={styles.container}>
      <Stack.Screen options={{ title: 'About Us', headerTintColor: Colors.primary }} />
      
      <View style={styles.logoContainer}>
        <Text style={{fontSize: 60}}>🏥</Text>
        <Text style={styles.appName}>Medi-Track</Text>
        <Text style={styles.version}>Version 1.0.0</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>Our Mission</Text>
        <Text style={styles.text}>
          To make healthcare accessible by connecting patients with nearby pharmacies instantly.
          No more running from shop to shop searching for medicines.
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.heading}>Developed By</Text>
        <Text style={styles.text}>
          • Niranjan Kumbhar (Lead Developer){'\n'}
          • Omkar Benure{'\n'}
          • Pratik Rokade{'\n'}
          • Prathmesh Raut
        </Text>
        <Text style={styles.subText}>
          Diploma in Computer Engineering{'\n'}
          MSBTE Final Year Project
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5', padding: 20 },
  logoContainer: { alignItems: 'center', marginVertical: 30 },
  appName: { fontSize: 28, fontWeight: 'bold', color: Colors.primary, marginTop: 10 },
  version: { color: '#888', marginTop: 5 },
  card: { backgroundColor: 'white', padding: 20, borderRadius: 15, marginBottom: 15, elevation: 2 },
  heading: { fontSize: 18, fontWeight: 'bold', color: Colors.accent, marginBottom: 10 },
  text: { color: '#555', lineHeight: 22 },
  subText: { color: '#888', marginTop: 10, fontStyle: 'italic', fontSize: 12 }
});