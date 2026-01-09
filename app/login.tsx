import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ActivityIndicator, BackHandler, Image, Platform, KeyboardAvoidingView, ScrollView } from 'react-native';
import { useRouter, Stack } from 'expo-router';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebaseConfig';
import { Colors } from './constants/colors';
import { Ionicons } from '@expo/vector-icons';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  // 1. DISABLE BACK BUTTON
  useEffect(() => {
    const backAction = () => {
      // Show an alert or simply exit the app
      Alert.alert('Hold on!', 'Are you sure you want to exit the app?', [
        { text: 'Cancel', onPress: () => null, style: 'cancel' },
        { text: 'YES', onPress: () => BackHandler.exitApp() },
      ]);
      return true; // Prevents the default "Back" action
    };

    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      backAction
    );

    return () => backHandler.remove();
  }, []);

  // --- VALIDATION LOGIC ---
  const isValidEmail = (email: string) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const handleLogin = async () => {
    // 1. Check Empty
    if (!email || !password) {
      return Alert.alert("Missing Info", "Please fill in all fields.");
    }
    // 2. Check Email Format
    if (!isValidEmail(email)) {
      return Alert.alert("Invalid Email", "Please enter a valid email address.");
    }
    // 3. Check Password Length
    if (password.length < 6) {
      return Alert.alert("Weak Password", "Password must be at least 6 characters.");
    }

    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.replace('/(tabs)');
    } catch (err: any) {
      Alert.alert("Login Failed", "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={{ flex: 1 }}
    >
      <ScrollView 
        contentContainerStyle={{ flexGrow: 1 }} 
        keyboardShouldPersistTaps="handled"
      >

    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* HEADER */}
      <View style={styles.headerBackground}>
        <View style={styles.logoCircle}>
          <Image 
  source={require('../assets/images/logo.png')} 
  style={{ width: 55, height: 55 }} 
/>
        </View>
        <Text style={styles.welcomeText}>Welcome Back</Text>
        <Text style={styles.subText}>Login to your account</Text>
      </View>

      {/* FORM */}
      <View style={styles.formCard}>
        
        <Text style={styles.label}>Email Address</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="mail-outline" size={20} color={Colors.primary} style={styles.icon} />
          <TextInput 
            placeholder="Enter your email" 
            style={styles.input} 
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            keyboardType="email-address"
          />
        </View>

        <Text style={styles.label}>Password</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="lock-closed-outline" size={20} color={Colors.primary} style={styles.icon} />
          <TextInput 
            placeholder="Enter your password" 
            style={styles.input} 
            value={password}
            onChangeText={setPassword}
            secureTextEntry={!showPassword} // <--- Toggles visibility
          />
          {/* EYE ICON BUTTON */}
          <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
            <Ionicons 
              name={showPassword ? "eye-off-outline" : "eye-outline"} 
              size={20} 
              color={Colors.textSecondary} 
            />
          </TouchableOpacity>
        </View>

        <TouchableOpacity style={styles.loginBtn} onPress={handleLogin} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>LOG IN</Text>}
        </TouchableOpacity>

        <View style={styles.footer}>
          <Text style={{ color: Colors.textSecondary }}>Don't have an account? </Text>
          <TouchableOpacity onPress={() => router.push('/register')}>
            <Text style={{ color: Colors.primary, fontWeight: 'bold' }}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
    </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  headerBackground: { backgroundColor: Colors.primary, height: '40%', borderBottomLeftRadius: 50, borderBottomRightRadius: 50, alignItems: 'center', justifyContent: 'center', paddingBottom: 50 },
  logoCircle: { width: 80, height: 80, backgroundColor: 'white', borderRadius: 40, justifyContent: 'center', alignItems: 'center', marginBottom: 15, elevation: 5 },
  welcomeText: { fontSize: 28, fontWeight: 'bold', color: 'white' },
  subText: { color: '#e0f2f1', fontSize: 16, marginTop: 5 },
  formCard: { backgroundColor: 'white', marginHorizontal: 20, marginTop: -60, borderRadius: 20, padding: 25, elevation: 10, shadowColor: '#000', shadowOpacity: 0.1, shadowRadius: 10 },
  label: { fontWeight: '600', color: Colors.primary, marginBottom: 5, marginTop: 10 },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: Colors.input, borderRadius: 10, borderWidth: 1, borderColor: Colors.border, marginBottom: 10, paddingHorizontal: 10, height: 50 },
  icon: { marginRight: 10 },
  input: { flex: 1, color: Colors.textPrimary },
  loginBtn: { backgroundColor: Colors.primary, padding: 15, borderRadius: 12, alignItems: 'center', marginTop: 20, elevation: 2 },
  btnText: { color: 'white', fontWeight: 'bold', fontSize: 16, letterSpacing: 1 },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 20 }
});