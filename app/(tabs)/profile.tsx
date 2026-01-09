import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, ScrollView, Switch} from 'react-native';
import { useRouter } from 'expo-router';
import { signOut, deleteUser } from 'firebase/auth';
import { auth } from '../../firebaseConfig';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../context/ThemeContext';

export default function ProfileScreen() {
  const router = useRouter();
  const user = auth.currentUser;
  const { colors, toggleTheme, isDark } = useTheme();

  // Logic: Get Display Name or Email User
  const userName = user?.displayName || user?.email?.split('@')[0] || 'Guest';

  // --- HANDLERS ---
  const handleComingSoon = (feature: string) => {
    Alert.alert("Coming Soon", `The '${feature}' feature is part of our future roadmap!`);
  };

  const handleLogout = async () => {
    Alert.alert("Log Out", "Are you sure you want to log out?", [
      { text: "Cancel", style: "cancel" },
      { text: "Log Out", style: 'destructive', onPress: async () => { await signOut(auth); router.replace('/login'); } }
    ]);
  };

  const handleDeleteAccount = async () => {
    if (!user) return;
    Alert.alert(
      "Delete Account",
      "⚠️ Warning: This action is permanent. All your data will be wiped. Are you sure?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "DELETE", style: 'destructive', 
          onPress: async () => {
            try {
              await deleteUser(user);
              Alert.alert("Account Deleted", "We are sorry to see you go.");
              router.replace('/login');
            } catch (error: any) {
              if (error.code === 'auth/requires-recent-login') {
                Alert.alert("Security Check", "Please Log Out and Log In again to verify your identity before deleting.");
              } else {
                Alert.alert("Error", error.message);
              }
            }
          } 
        }
      ]
    );
  };

  // --- REUSABLE MENU ITEM ---
  const MenuItem = ({ icon, title, subtitle, onPress, isDanger, isSwitch }: any) => (
    <TouchableOpacity 
      style={[styles.menuItem, { borderBottomColor: colors.border }]} 
      onPress={onPress}
      activeOpacity={isSwitch ? 1 : 0.7} // Disable highlight for switch
    >
      <View style={[styles.iconBox, { backgroundColor: isDanger ? '#FFEBEE' : (isDark ? '#333' : '#E0F7FA') }]}> 
        <Ionicons name={icon} size={22} color={isDanger ? 'red' : colors.primary} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={[styles.menuText, { color: isDanger ? 'red' : colors.textPrimary }]}>{title}</Text>
        {subtitle && <Text style={{ color: colors.textSecondary, fontSize: 12 }}>{subtitle}</Text>}
      </View>
      
      {/* SHOW SWITCH OR ARROW */}
      {isSwitch ? (
        <Switch 
          value={isDark} 
          onValueChange={toggleTheme} 
          trackColor={{ false: '#767577', true: colors.primary }}
          thumbColor={isDark ? '#fff' : '#f4f3f4'}
        />
      ) : (
        <Ionicons name="chevron-forward" size={20} color={colors.textSecondary} />
      )}
    </TouchableOpacity>
  );

  return (
    <View style={{ flex: 1, backgroundColor: colors.primary }}>
      <ScrollView 
        contentContainerStyle={{ paddingBottom: 10 }} 
        showsVerticalScrollIndicator={false}
        overScrollMode="never" 
        bounces={false} 
      >
        
        {/* HEADER SECTION */}
        <View style={styles.header}>
          <View style={[styles.avatarContainer, { borderColor: colors.background }]}>
            <Text style={[styles.avatarText, { color: colors.background }]}>
              {userName.charAt(0).toUpperCase()}
            </Text>
          </View>
          
          <Text style={styles.nameText}>Hello, {userName}</Text>
          <Text style={styles.emailText}>{user?.email}</Text>
          
          <TouchableOpacity style={styles.editBtn} onPress={() => handleComingSoon("Edit Profile")}>
            <Ionicons name="pencil" size={16} color="white" style={{ marginRight: 5 }} />
            <Text style={styles.editBtnText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        {/* CONTENT SECTION */}
        <View style={{ backgroundColor: colors.background, flex: 1, minHeight: 600 }}>
          
          {/* STATS (Placeholders) */}
          <View style={[styles.statsContainer, { backgroundColor: colors.card, shadowColor: colors.textPrimary }]}>
            <TouchableOpacity style={styles.statBox} onPress={() => handleComingSoon("Orders History")}>
                <Text style={[styles.statNumber, { color: colors.accent }]}>0</Text>
                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Orders</Text>
            </TouchableOpacity>
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            
            <TouchableOpacity style={styles.statBox} onPress={() => handleComingSoon("Wishlist")}>
                <Text style={[styles.statNumber, { color: colors.accent }]}>0</Text>
                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Wishlist</Text>
            </TouchableOpacity>
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            
            <TouchableOpacity style={styles.statBox} onPress={() => handleComingSoon("Coupons")}>
                <Text style={[styles.statNumber, { color: colors.accent }]}>2</Text>
                <Text style={[styles.statLabel, { color: colors.textSecondary }]}>Coupons</Text>
            </TouchableOpacity>
          </View>

          {/* MENUS */}
          <View style={styles.section}>
            <Text style={[styles.sectionHeader, { color: colors.textSecondary }]}>MY ACTIVITY</Text>
            <View style={[styles.menuCard, { backgroundColor: colors.card }]}>
              <MenuItem icon="cube-outline" title="My Orders" subtitle="Track active orders" onPress={() => handleComingSoon("My Orders")} />
              <MenuItem icon="heart-outline" title="Saved Medicines" onPress={() => handleComingSoon("Saved Medicines")} />
            </View>
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionHeader, { color: colors.textSecondary }]}>SETTINGS</Text>
            <View style={[styles.menuCard, { backgroundColor: colors.card }]}>
              {/* Notification Permission is ON in Home, but Screen is Coming Soon */}
              <MenuItem icon="notifications-outline" title="Notifications" onPress={() => handleComingSoon("Notification Settings")} />
              <MenuItem icon="shield-checkmark-outline" title="Privacy Policy" onPress={() => handleComingSoon("Privacy Policy")} />
              
              {/* THEME TOGGLE (Functional) */}
              <MenuItem 
                icon={isDark ? "moon" : "sunny"} 
                title={isDark ? "Dark Mode" : "Light Mode"} 
                isSwitch={true} 
              />
            </View>
          </View>

          <View style={styles.section}>
            <Text style={[styles.sectionHeader, { color: colors.textSecondary }]}>SUPPORT</Text>
            <View style={[styles.menuCard, { backgroundColor: colors.card }]}>
              <MenuItem 
                icon="information-circle-outline" 
                title="About Us" 
                onPress={() => handleComingSoon("About Us")} 
              />
            </View>
          </View>

          {/* DANGER ZONE (Functional) */}
          <View style={styles.section}>
              <Text style={[styles.sectionHeader, { color: 'red' }]}>DANGER ZONE</Text>
              <View style={[styles.menuCard, { backgroundColor: colors.card, borderColor: '#ffcdd2', borderWidth: 1 }]}>
                <MenuItem icon="log-out-outline" title="Log Out" onPress={handleLogout} />
                
                <View style={{ height: 1, backgroundColor: colors.border, marginLeft: 60 }} />
                
                <MenuItem 
                  icon="trash-outline" 
                  title="Delete Account" 
                  subtitle="Permanently remove your data"
                  isDanger 
                  onPress={handleDeleteAccount} 
                />
              </View>
          </View>

          <Text style={[styles.versionText, { color: colors.textSecondary }]}>Medi-Track v1.0.0</Text>
          <View style={{height: 50}} /> 
        </View>

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    paddingTop: 60, paddingBottom: 40,
    alignItems: 'center',
    zIndex: 1
  },
  avatarContainer: {
    width: 90, height: 90, borderRadius: 45,
    justifyContent: 'center', alignItems: 'center',
    borderWidth: 4, marginBottom: 10
  },
  avatarText: { fontSize: 36, fontWeight: 'bold' },
  nameText: { fontSize: 22, fontWeight: 'bold', color: 'white' },
  emailText: { fontSize: 14, color: '#E0F2F1', marginBottom: 15 },
  editBtn: { 
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.2)', 
    paddingHorizontal: 20, paddingVertical: 8, borderRadius: 20,
    borderWidth: 1, borderColor: 'rgba(255,255,255,0.3)'
  },
  editBtnText: { color: 'white', fontWeight: '600' },

  statsContainer: {
    flexDirection: 'row', 
    marginHorizontal: 20, marginTop: -30,
    borderRadius: 15, padding: 15,
    elevation: 4, shadowOpacity: 0.1,
    zIndex: 2 
  },
  statBox: { flex: 1, alignItems: 'center' },
  statNumber: { fontSize: 18, fontWeight: 'bold' },
  statLabel: { fontSize: 12 },
  divider: { width: 1 },

  section: { marginTop: 25, paddingHorizontal: 20 },
  sectionHeader: { fontSize: 13, fontWeight: 'bold', marginBottom: 10, marginLeft: 5, letterSpacing: 1 },
  menuCard: { borderRadius: 15, paddingVertical: 5, elevation: 2 },
  
  menuItem: { 
    flexDirection: 'row', alignItems: 'center', 
    paddingVertical: 15, paddingHorizontal: 15, 
  },
  iconBox: { width: 35, height: 35, borderRadius: 8, justifyContent: 'center', alignItems: 'center', marginRight: 15 },
  menuText: { fontSize: 16, fontWeight: '500' },

  versionText: { textAlign: 'center', marginTop: 30, marginBottom: 20 }
});