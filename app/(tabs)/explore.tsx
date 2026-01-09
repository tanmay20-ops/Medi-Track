import React, { useState } from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity, Linking, Alert, Platform } from 'react-native';
import MapView, { Marker, Callout, PROVIDER_GOOGLE } from 'react-native-maps';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useTheme } from '../context/ThemeContext';

// --- DUMMY DATA (Essential for Demo) ---
const PHARMACIES = [
  { id: 1, title: "Wellness Forever", description: "Open 24/7 • 1.2km away", lat: 18.5204, long: 73.8567 },
  { id: 2, title: "Apollo Pharmacy", description: "Stock available • 0.8km away", lat: 18.5244, long: 73.8500 },
  { id: 3, title: "Poona Drug Store", description: "Discount 10% • 2.5km away", lat: 18.5150, long: 73.8600 },
  { id: 4, title: "MedPlus", description: "Home Delivery • 3.0km away", lat: 18.5300, long: 73.8400 },
];

// --- DARK MAP STYLE ---
const DARK_MAP_STYLE = [
  { elementType: "geometry", stylers: [{ color: "#242f3e" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#242f3e" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#746855" }] },
  { featureType: "administrative.locality", elementType: "labels.text.fill", stylers: [{ color: "#d59563" }] },
  { featureType: "poi", elementType: "labels.text.fill", stylers: [{ color: "#d59563" }] },
  { featureType: "poi.park", elementType: "geometry", stylers: [{ color: "#263c3f" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#38414e" }] },
  { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#212a37" }] },
  { featureType: "road", elementType: "labels.text.fill", stylers: [{ color: "#9ca5b3" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#17263c" }] },
];

export default function MapScreen() {
  const router = useRouter();
  const { colors, isDark } = useTheme();

  const [region, setRegion] = useState({
    latitude: 18.5204,
    longitude: 73.8567,
    latitudeDelta: 0.05,
    longitudeDelta: 0.05,
  });

  // 1. FIXED NAVIGATION LINK
  const handleNavigate = (lat: number, long: number) => {
    const url = Platform.select({
      ios: `maps:0,0?q=${lat},${long}`,
      android: `geo:0,0?q=${lat},${long}(Pharmacy)`
    });
    
    // Fallback if platform specific doesn't work
    const webUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${long}`;
    
    Linking.openURL(url || webUrl).catch(() => {
        Linking.openURL(webUrl);
    });
  };

  const handleComingSoon = () => {
    Alert.alert("Coming Soon", "A detailed list view with filters is coming in the next update!");
  };

  return (
    <View style={styles.container}>
      
      {/* MAP VIEW */}
      <MapView
        style={styles.map}
        provider={PROVIDER_GOOGLE} 
        initialRegion={region}
        showsUserLocation={true}
        showsMyLocationButton={true}
        customMapStyle={isDark ? DARK_MAP_STYLE : []}
      >
        {PHARMACIES.map((shop) => (
          <Marker
            key={shop.id}
            coordinate={{ latitude: shop.lat, longitude: shop.long }}
          >
            {/* Custom Pin Icon */}
            <View style={[styles.markerContainer, { borderColor: colors.primary, backgroundColor: isDark ? '#333' : 'white' }]}>
              <Ionicons name="location" size={30} color={colors.primary} />
            </View>

            {/* Popup Callout */}
            <Callout tooltip onPress={() => handleNavigate(shop.lat, shop.long)}>
              <View style={[styles.calloutCard, { backgroundColor: colors.card }]}>
                <Text style={[styles.shopName, { color: colors.accent }]}>{shop.title}</Text>
                <Text style={[styles.shopDesc, { color: colors.textSecondary }]}>{shop.description}</Text>
                <View style={[styles.navBtn, { backgroundColor: colors.primary }]}>
                  <Text style={styles.navText}>Get Directions</Text>
                </View>
              </View>
            </Callout>
          </Marker>
        ))}
      </MapView>

      {/* OVERLAY: Bottom Card */}
      <View style={[styles.bottomCard, { backgroundColor: colors.card }]}>
        <View>
            <Text style={[styles.headerText, { color: colors.textPrimary }]}>Pharmacies Near You</Text>
            <Text style={[styles.subText, { color: colors.textSecondary }]}>{PHARMACIES.length} stores found</Text>
        </View>
        
        {/* 2. UPDATED "View List" TO COMING SOON */}
        <TouchableOpacity style={[styles.listBtn, { backgroundColor: colors.accent }]} onPress={handleComingSoon}>
          <Ionicons name="list" size={20} color="white" style={{ marginRight: 10 }} />
          <Text style={{ color: 'white', fontWeight: 'bold' }}>View List</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { width: Dimensions.get('window').width, height: Dimensions.get('window').height },
  
  // Custom Marker
  markerContainer: {
    padding: 2, borderRadius: 20, elevation: 5,
    borderWidth: 1, 
    alignItems: 'center', justifyContent: 'center'
  },

  // Callout (Popup)
  calloutCard: {
    padding: 10, borderRadius: 10, width: 150, alignItems: 'center',
    elevation: 5, marginBottom: 5
  },
  shopName: { fontWeight: 'bold', fontSize: 14, marginBottom: 2 },
  shopDesc: { fontSize: 10, marginBottom: 5 },
  navBtn: { paddingVertical: 5, paddingHorizontal: 10, borderRadius: 5 },
  navText: { color: 'white', fontSize: 10, fontWeight: 'bold' },

  // Bottom Floating Card
  bottomCard: {
    position: 'absolute', bottom: 100, // Adjusted height
    left: 20, right: 20,
    borderRadius: 20, padding: 20,
    elevation: 10, shadowColor: '#000', shadowOpacity: 0.1,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'
  },
  headerText: { fontSize: 16, fontWeight: 'bold' },
  subText: { fontSize: 12 },
  listBtn: { 
    flexDirection: 'row', 
    justifyContent: 'center', alignItems: 'center', 
    paddingVertical: 10, paddingHorizontal: 15, borderRadius: 12 
  }
});