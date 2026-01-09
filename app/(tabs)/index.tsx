import React, { useState, useCallback, useRef, useEffect } from 'react';
import { 
  View, TextInput, Text, ActivityIndicator, StyleSheet, 
  TouchableOpacity, Linking, Alert, ScrollView, RefreshControl, Dimensions 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, Stack, useLocalSearchParams } from 'expo-router';
import { auth } from '../../firebaseConfig';
import { useTheme } from '../context/ThemeContext';
import { searchMedicines } from '../../services/firebase'; 
import { SearchResult } from '../../types';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  // --- HOOKS & STATE ---
  const { colors, isDark } = useTheme();
  const router = useRouter();
  const params = useLocalSearchParams();
  const user = auth.currentUser;
  
  // Logic: Get User Name or Default
  const userName = user?.displayName || user?.email?.split('@')[0] || 'Guest';

  const [searchText, setSearchText] = useState<string>('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [refreshing, setRefreshing] = useState(false);
  const [filteredSuggestions, setFilteredSuggestions] = useState<string[]>([]);
  
  const searchInputRef = useRef<TextInput>(null);

  // --- SUGGESTION LIST ---
  const SUGGESTIONS = [
    "Paracetamol", "Dolo 650", "Vicks VapoRub", "Vitamin C", 
    "Azithromycin", "Cough Syrup", "Bandage", "Sanitizer", 
    "N95 Mask", "Digene", "Crocin"
  ];

  // --- EFFECTS ---
  useEffect(() => {
    if (params.autoFocus === 'true') {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 100);
    }
  }, [params.autoFocus]);

  // --- HANDLERS ---
  const handleComingSoon = (feature: string) => {
    Alert.alert("Coming Soon", `The '${feature}' feature is part of our future roadmap!`);
  };

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setSearchText('');
    setResults([]);
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  }, []);

  const handleNavigate = (lat: number, long: number) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${lat},${long}`;
    Linking.openURL(url);
  };

  const handleTextChange = (text: string) => {
    setSearchText(text);
    if (text.length > 0) {
      const matches = SUGGESTIONS.filter(item => item.toLowerCase().includes(text.toLowerCase()));
      setFilteredSuggestions(matches);
    } else {
      setFilteredSuggestions([]);
    }
  };

  const handleSearch = async (manualText?: string) => {
    const query = manualText || searchText;
    setFilteredSuggestions([]); 
    if (!query.trim()) return;

    setLoading(true);
    // Real Firebase Search
    const data = await searchMedicines(query); 
    setResults(data);
    setLoading(false);
  };

  const handleSuggestionClick = (text: string) => {
    setSearchText(text);
    setFilteredSuggestions([]); 
    handleSearch(text);
  };

  // --- SUB-COMPONENT: DASHBOARD (Banners & Grid) ---
  const Dashboard = () => (
    <View style={{ marginTop: 20 }}>
      {/* Banners */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 25 }}>
        
        {/* Banner 1 */}
        <TouchableOpacity 
          activeOpacity={0.9} 
          onPress={() => handleComingSoon("Discount Offers")}
          style={[styles.bannerCard, { backgroundColor: '#E0F7FA' }]}
        >
          <View style={{ flex: 1 }}>
            <Text style={[styles.bannerTitle, { color: '#006064' }]}>Flat 25% OFF</Text>
            <Text style={[styles.bannerSub, { color: '#555' }]}>On your first medicine order</Text>
            <View style={[styles.bannerBtn, { backgroundColor: '#00838F' }]}>
              <Text style={styles.bannerBtnText}>Order Now</Text>
            </View>
          </View>
          <Text style={{ fontSize: 50 }}>💊</Text>
        </TouchableOpacity>

        {/* Banner 2 */}
        <TouchableOpacity 
          activeOpacity={0.9} 
          onPress={() => handleComingSoon("Free Delivery")}
          style={[styles.bannerCard, { backgroundColor: '#FFF3E0' }]}
        >
          <View style={{ flex: 1 }}>
            <Text style={[styles.bannerTitle, { color: '#E65100' }]}>Free Delivery</Text>
            <Text style={[styles.bannerSub, { color: '#555' }]}>Get medicines at your door</Text>
            <View style={[styles.bannerBtn, { backgroundColor: '#E65100' }]}>
              <Text style={styles.bannerBtnText}>Book Now</Text>
            </View>
          </View>
          <Text style={{ fontSize: 50 }}>🚚</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Services Grid */}
      <Text style={[styles.sectionTitle, { color: colors.accent }]}>Our Services</Text>
      <View style={styles.gridContainer}>
        
        {/* Prescription Upload */}
        <TouchableOpacity style={styles.gridItem} onPress={() => handleComingSoon("Prescription Upload")}>
          <View style={[styles.iconBox, { backgroundColor: isDark ? '#333' : '#E3F2FD' }]}>
            <Ionicons name="document-text" size={28} color="#2196F3" />
          </View>
          <Text style={[styles.gridLabel, { color: colors.textSecondary }]}>Prescription</Text>
        </TouchableOpacity>
        
        {/* Doctor Consultation */}
        <TouchableOpacity style={styles.gridItem} onPress={() => handleComingSoon("Doctor Consultation")}>
          <View style={[styles.iconBox, { backgroundColor: isDark ? '#333' : '#F3E5F5' }]}>
            <Ionicons name="medkit" size={28} color="#9C27B0" />
          </View>
          <Text style={[styles.gridLabel, { color: colors.textSecondary }]}>Doctor</Text>
        </TouchableOpacity>
        
        {/* Lab Tests */}
        <TouchableOpacity style={styles.gridItem} onPress={() => handleComingSoon("Lab Tests")}>
          <View style={[styles.iconBox, { backgroundColor: isDark ? '#333' : '#E0F2F1' }]}>
            <Ionicons name="flask" size={28} color="#009688" />
          </View>
          <Text style={[styles.gridLabel, { color: colors.textSecondary }]}>Lab Tests</Text>
        </TouchableOpacity>
        
        {/* Emergency (Actually Works) */}
        <TouchableOpacity style={styles.gridItem} onPress={() => Linking.openURL('tel:108')}>
          <View style={[styles.iconBox, { backgroundColor: isDark ? '#333' : '#FFEBEE' }]}>
            <Ionicons name="medical" size={28} color="#F44336" />
          </View>
          <Text style={[styles.gridLabel, { color: colors.textSecondary }]}>Emergency</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  // --- MAIN RENDER ---
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* HEADER */}
      <View style={styles.headerRow}>
        <View>
          <Text style={[styles.greeting, { color: colors.textSecondary }]}>
            Hello, {userName} 👋
          </Text>
          <Text style={[styles.appTitle, { color: colors.accent }]}>Find Medicines</Text>
        </View>
      </View>

      {/* SEARCH BAR AREA */}
      <View style={{ zIndex: 10 }}> 
        <View style={styles.searchContainer}>
          <TextInput 
            ref={searchInputRef}
            placeholder="Search Medicine (e.g. Dolo)" 
            placeholderTextColor={colors.textSecondary}
            value={searchText}
            onChangeText={handleTextChange}
            style={[styles.searchInput, { backgroundColor: colors.input, color: colors.textPrimary, borderColor: colors.border }]}
          />
          <TouchableOpacity onPress={() => handleSearch()} style={[styles.searchBtn, { backgroundColor: colors.primary }]}>
            <Ionicons name="search" size={24} color="white" />
          </TouchableOpacity>
        </View>

        {/* SUGGESTIONS DROPDOWN */}
        {filteredSuggestions.length > 0 && (
          <View style={[styles.suggestionBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
            {filteredSuggestions.map((item, index) => (
              <TouchableOpacity 
                key={index} 
                style={[styles.suggestionItem, { borderBottomColor: colors.border }]} 
                onPress={() => handleSuggestionClick(item)}
              >
                <Ionicons name="search-outline" size={16} color={colors.textSecondary} style={{marginRight: 10}} />
                <Text style={{ color: colors.textPrimary }}>{item}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>

      {/* FLOATING CHATBOT BUTTON */}
      <TouchableOpacity 
        onPress={() => router.push('/chatbot')}
        style={[styles.fab, { backgroundColor: colors.primary }]}
      >
        <Ionicons name="chatbubble-ellipses" size={30} color="white" />
      </TouchableOpacity>

      {/* LOADING INDICATOR */}
      {loading && <ActivityIndicator size="large" color={colors.primary} style={{marginTop: 20}} />}

      {/* SCROLLABLE CONTENT */}
      <ScrollView 
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[colors.primary]} tintColor={colors.primary} />}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {!loading && results.length === 0 ? (
          searchText.length > 0 ? (
             <View style={{ alignItems: 'center', marginTop: 30 }}>
                <Text style={{ fontSize: 40 }}>🔍</Text>
                <Text style={[styles.notFoundText, { color: colors.textSecondary }]}>No medicines found.</Text>
             </View>
          ) : (
             <Dashboard /> 
          )
        ) : (
          // SEARCH RESULTS LIST
          results.map((item) => (
            <TouchableOpacity 
              key={item.id}
              activeOpacity={0.9}
              onPress={() => router.push({ pathname: "/store-details", params: { data: JSON.stringify(item) } })}
            >
              <View style={[styles.card, { backgroundColor: colors.card, borderLeftColor: colors.primary }]}>
                <Text style={[styles.storeName, { color: colors.accent }]}>{item.store.storeName}</Text>
                <Text style={{ color: colors.textPrimary }}>💊 {item.medicine.name} - {item.medicine.dosage}</Text>
                <Text style={{ color: colors.textPrimary }}>💰 Price: ₹{item.medicine.price}</Text>
                <Text style={{color: item.medicine.quantity < 10 ? 'red' : 'green'}}>
                    📦 Stock: {item.medicine.quantity}
                </Text>
                
                <View style={styles.actionRow}>
                  {/* Call Button */}
                  <TouchableOpacity 
                    style={[styles.actionButton, { backgroundColor: colors.primary }]}
                    onPress={() => Linking.openURL(`tel:${item.store.contactNumber}`)}
                  > 
                    <Text style={styles.actionText}>📞 Call</Text>
                  </TouchableOpacity>
                  
                  {/* Navigate Button */}
                  <TouchableOpacity 
                    style={[styles.actionButton, { backgroundColor: colors.primary }]} 
                    onPress={() => handleNavigate(item.store.location.latitude, item.store.location.longitude)}
                  >
                    <Text style={styles.actionText}>📍 Directions</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </View>
  );
}

// --- STYLES ---
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, paddingTop: 50 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 },
  greeting: { fontSize: 14 },
  appTitle: { fontSize: 24, fontWeight: 'bold' },
  
  searchContainer: { flexDirection: 'row', gap: 10, marginBottom: 10 },
  searchInput: { flex: 1, padding: 12, borderRadius: 10, borderWidth: 1 },
  searchBtn: { padding: 12, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  
  suggestionBox: { position: 'absolute', top: 55, left: 0, right: 0, borderRadius: 10, elevation: 5, zIndex: 100, padding: 5, borderWidth: 1 },
  suggestionItem: { flexDirection: 'row', alignItems: 'center', padding: 12, borderBottomWidth: 1 },

  bannerCard: { width: width * 0.75, height: 140, borderRadius: 15, padding: 20, marginRight: 15, flexDirection: 'row', alignItems: 'center', elevation: 3 },
  bannerTitle: { fontSize: 20, fontWeight: 'bold' },
  bannerSub: { fontSize: 12, marginTop: 5, marginBottom: 15 },
  bannerBtn: { paddingVertical: 8, paddingHorizontal: 15, borderRadius: 20, alignSelf: 'flex-start' },
  bannerBtnText: { color: 'white', fontWeight: 'bold', fontSize: 12 },
  
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  gridContainer: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 25 },
  gridItem: { width: '23%', alignItems: 'center', gap: 8 },
  iconBox: { width: 55, height: 55, borderRadius: 15, justifyContent: 'center', alignItems: 'center', elevation: 2 },
  gridLabel: { fontSize: 12, fontWeight: '500' },
  
  notFoundText: { marginTop: 10, fontSize: 18 },
  card: { padding: 15, borderRadius: 10, marginBottom: 10, elevation: 3, borderLeftWidth: 5 },
  storeName: { fontSize: 18, fontWeight: 'bold', marginBottom: 5 },
  actionRow: { flexDirection: 'row', marginTop: 15, gap: 10 },
  actionButton: { flex: 1, paddingVertical: 10, borderRadius: 8, alignItems: 'center' },
  actionText: { color: 'white', fontWeight: 'bold' },

  fab: {
    position: 'absolute',
    bottom: 30, // Adjusted from top: 560 so it stays at the bottom on all screens
    right: 20,
    width: 60, height: 60,
    borderRadius: 30,
    justifyContent: 'center', alignItems: 'center',
    elevation: 5,
    zIndex: 999, // Ensures it sits on top of everything
    shadowColor: "#000", shadowOpacity: 0.3, shadowRadius: 3, shadowOffset: { width: 0, height: 2 }
  }
});