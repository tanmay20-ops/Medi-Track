import { Stack } from 'expo-router';
import 'react-native-reanimated';
import { ThemeProvider } from './context/ThemeContext';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  return (
    <ThemeProvider>
      <Stack screenOptions={{ headerShown: false }}>
        
        {/* 1. Splash Screen / Initial Route */}
        <Stack.Screen name="index" />

        {/* 2. Main Tabs (Home, Cart, Profile) */}
        <Stack.Screen name="(tabs)" />
        
        {/* 3. Auth Screens */}
        <Stack.Screen name="login" />
        <Stack.Screen 
          name="register" 
          options={{ title: 'Create Account', headerShown: true }} // Header shown only for Register
        />
        
        {/* 4. Other Screens */}
        <Stack.Screen name="modal" options={{ presentation: 'modal' }} />
        <Stack.Screen name="store-details" />
        <Stack.Screen name="about" options={{ title: 'About Us', headerShown: true }} />

      </Stack>
    </ThemeProvider>
  );
}