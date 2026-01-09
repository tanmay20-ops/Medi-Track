import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image, Alert, Platform, ActivityIndicator, KeyboardAvoidingView, ScrollView } from 'react-native';
import { useRouter, Stack } from 'expo-router'; 
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';
import { auth } from '../firebaseConfig';
import { Colors } from './constants/colors';
import { Ionicons } from '@expo/vector-icons';

export default function RegisterScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleRegister = async () => {
    if (!email || !password || !confirmPassword || !username) return Alert.alert("Error", "Please fill in all fields");
    if (password !== confirmPassword) return Alert.alert("Error", "Passwords do not match");
    if (password.length < 6) return Alert.alert("Error", "Password must be at least 6 characters");

    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      await updateProfile(user, {
        displayName: username 
      });

      Alert.alert('Success', 'Account created successfully!');
      router.replace('/(tabs)');
    } catch (error: any) {
      Alert.alert("Registration Failed", error.message);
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

      {/* LAYER 1: THE COLORED BACKGROUND HEADER */}
      <View style={styles.headerBackground}>
        <View style={styles.logoCircle}>
           <Image 
            source={require('../assets/images/logo.png')} 
            style={{ width: 55, height: 55 }} 
          />
        </View>
        <Text style={styles.welcomeText}>New Account</Text>
        <Text style={styles.subText}>Join Medi-Track for free</Text>
      </View>

      {/* LAYER 2: THE FLOATING WHITE FORM */}
      <View style={styles.formCard}>

        <Text style={styles.label}>Username</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="person-outline" size={20} color="#666" style={styles.icon} />
          <TextInput 
            placeholder="Username" 
            value={username}
            onChangeText={setUsername}
            style={styles.input}
          />
        </View>
          
        <Text style={styles.label}>Email Address</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="mail-outline" size={20} color={Colors.primary} style={styles.icon} />
          <TextInput 
            placeholder="Enter your email" 
            style={styles.input} 
            value={email} onChangeText={setEmail}
            autoCapitalize="none" keyboardType="email-address"
          />
        </View>

        <Text style={styles.label}>Create Password</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="lock-closed-outline" size={20} color={Colors.primary} style={styles.icon} />
          <TextInput 
            placeholder="Minimum 6 characters" 
            style={styles.input} 
            value={password} onChangeText={setPassword}
            secureTextEntry={!showConfirmPassword}
          />
          <TouchableOpacity onPress={() => setShowConfirmPassword(!showConfirmPassword)}>
                      <Ionicons 
                        name={showConfirmPassword ? "eye-off-outline" : "eye-outline"} 
                        size={20} 
                        color={Colors.textSecondary} 
                      />
                    </TouchableOpacity>
        </View>

        <Text style={styles.label}>Confirm Password</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="shield-checkmark-outline" size={20} color={Colors.primary} style={styles.icon} />
          <TextInput 
            placeholder="Re-enter password" 
            style={styles.input} 
            value={confirmPassword} 
            onChangeText={setConfirmPassword}
            secureTextEntry={!showPassword}
          />
         <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                     <Ionicons 
                       name={showPassword ? "eye-off-outline" : "eye-outline"} 
                       size={20} 
                       color={Colors.textSecondary} 
                     />
                   </TouchableOpacity>
        </View>

        {/* SIGN UP BUTTON */}
        <TouchableOpacity style={styles.registerBtn} onPress={handleRegister} disabled={loading}>
          {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.btnText}>SIGN UP</Text>}
        </TouchableOpacity>

        {/* LOGIN LINK */}
        <View style={styles.footer}>
          <Text style={{ color: Colors.textSecondary }}>Already have an account? </Text>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={{ color: Colors.primary, fontWeight: 'bold' }}>Log In</Text>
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
  
  // HEADER (Layer 1)
  headerBackground: {
    backgroundColor: Colors.primary, // Teal
    height: '40%', // Takes up top 40% of screen
    borderBottomLeftRadius: 50,
    borderBottomRightRadius: 50,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 50
  },
  logoCircle: {
    width: 80, height: 80, backgroundColor: 'white', borderRadius: 40,
    justifyContent: 'center', alignItems: 'center', marginBottom: 15,
    elevation: 5
  },
  welcomeText: { fontSize: 28, fontWeight: 'bold', color: 'white' },
  subText: { color: '#e0f2f1', fontSize: 16, marginTop: 5 },

  // FORM CARD (Layer 2)
  formCard: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginTop: -60, // <--- THIS CREATES THE LAYER EFFECT (Pulls it up)
    borderRadius: 20,
    padding: 25,
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },
  
  label: { fontWeight: '600', color: Colors.textPrimary, marginBottom: 5, marginTop: 10 },

  inputContainer: {
    flexDirection: 'row', alignItems: 'center',
    backgroundColor: Colors.input,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 5,
    paddingHorizontal: 10,
    height: 50
  },
  icon: { marginRight: 10 },
  input: { flex: 1, color: Colors.textPrimary },

  registerBtn: {
    backgroundColor: Colors.primary,
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 25,
    elevation: 2
  },
  btnText: { color: 'white', fontWeight: 'bold', fontSize: 16, letterSpacing: 1 },
  
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 20 }
});