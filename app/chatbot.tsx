import React, { useState, useRef, useEffect } from 'react';
import { 
  View, Text, TextInput, TouchableOpacity, FlatList, 
  StyleSheet, KeyboardAvoidingView, Platform, ActivityIndicator 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useTheme } from './context/ThemeContext';

// rules
const HEALTH_RULES: { [key: string]: string } = {
  // Greetings
  "hi": "Hello! I am Medi-Bot. How can I help you today? (Try asking about 'Fever', 'Burns', or 'Stomach Pain')",
  "hello": "Hi there! How can I assist you with your health needs?",
  
  // Common Illnesses
  "fever": "For mild fever, stay hydrated and rest. You can take Paracetamol (Dolo 650). If fever persists > 3 days, consult a doctor.",
  "cold": "Common cold can be managed with steam inhalation and Vitamin C. If you have a sore throat, try salt water gargles.",
  "headache": "Rest in a dark room and stay hydrated. Balm or aspirin can help. If it's severe, please see a doctor.",
  "cough": "For dry cough, try honey with warm water. For wet cough, a mucolytic syrup might help. Consult a pharmacist for the exact brand.",
  
  // New Health Topics
  "stomach": "Avoid solid food. Drink clear fluids like water or ginger ale. If pain is severe (especially on the right side), go to the ER immediately.",
  "burn": "Run cool (not cold) water over the burn for 10-15 mins. Do not apply ice or butter. Cover with a clean, non-stick bandage.",
  "dehydration": "Drink water mixed with ORS (Oral Rehydration Salts) or an electrolyte drink. Rest in a cool place.",
  "sprain": "Follow R.I.C.E: Rest, Ice (20 mins), Compression (bandage), and Elevation. Avoid putting weight on it.",
  "cut": "Clean the area with water. Apply pressure to stop bleeding. Use an antiseptic and cover with a bandage.",

  // Emergency
  "emergency": "⚠️ If this is a medical emergency, please call 108 or 102 immediately. Do not rely on a chatbot.",
  "default": "I'm not sure about that. Please try asking about 'Fever', 'Burn', 'Stomach', or 'Cough'."
};

type Message = { id: string; text: string; sender: 'user' | 'bot' };

export default function ChatbotScreen() {
  const router = useRouter();
  const { colors, isDark } = useTheme(); 
  
  const [inputText, setInputText] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', text: "Hi! 👋 I'm Medi-Bot. Ask me about your symptoms.", sender: 'bot' }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  
  const flatListRef = useRef<FlatList>(null);

  // --- 2. LOGIC TO PROCESS MESSAGE ---
  const sendMessage = () => {
    if (!inputText.trim()) return;

    const userMsg: Message = { id: Date.now().toString(), text: inputText, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Simulate thinking delay
    setTimeout(() => {
      const lowerInput = userMsg.text.toLowerCase();
      let botResponse = HEALTH_RULES['default'];

      // Check keywords
      for (const key in HEALTH_RULES) {
        if (lowerInput.includes(key)) {
          botResponse = HEALTH_RULES[key];
          break;
        }
      }

      const botMsg: Message = { id: (Date.now() + 1).toString(), text: botResponse, sender: 'bot' };
      setMessages(prev => [...prev, botMsg]);
      setIsTyping(false);
    }, 1000); 
  };

  useEffect(() => {
    flatListRef.current?.scrollToEnd({ animated: true });
  }, [messages, isTyping]);

  // --- 3. RENDER UI ---
  const renderItem = ({ item }: { item: Message }) => {
    const isUser = item.sender === 'user';
    return (
      <View style={[
        styles.msgBubble, 
        isUser ? styles.userBubble : { backgroundColor: isDark ? '#333' : '#E0E0E0' },
        { alignSelf: isUser ? 'flex-end' : 'flex-start' }
      ]}>
        <Text style={{ color: isUser ? 'white' : (isDark ? 'white' : 'black') }}>
          {item.text}
        </Text>
      </View>
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      
      {/* HEADER */}
      <View style={[styles.header, { backgroundColor: colors.primary }]}>
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <View style={{ marginLeft: 15 }}>
          <Text style={styles.headerTitle}>Medi-Bot</Text>
          <Text style={styles.headerSub}>Health Assistant</Text>
        </View>
      </View>

      {/* KEYBOARD HANDLING WRAPPER */}
      <KeyboardAvoidingView 
        style={{ flex: 1 }} 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 90 : 0}
      >
        {/* CHAT AREA */}
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderItem}
          keyExtractor={item => item.id}
          contentContainerStyle={{ padding: 15, paddingBottom: 20 }}
          style={{ flex: 1 }} 
          ListFooterComponent={isTyping ? <View style={{ marginLeft: 10, paddingVertical: 10 }}><ActivityIndicator color={colors.primary} size="small" /></View> : null}
        />

        {/* INPUT AREA */}
        <View style={[styles.inputContainer, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
          <TextInput
            style={[styles.input, { backgroundColor: isDark ? '#444' : '#f0f0f0', color: colors.textPrimary }]}
            placeholder="Type symptoms (e.g., Fever)..."
            placeholderTextColor="#999"
            value={inputText}
            onChangeText={setInputText}
          />
          <TouchableOpacity onPress={sendMessage} style={[styles.sendBtn, { backgroundColor: colors.primary }]}>
            <Ionicons name="send" size={20} color="white" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>

    </View>
  );
}

const styles = StyleSheet.create({
  header: { padding: 15, paddingTop: 50, flexDirection: 'row', alignItems: 'center', elevation: 4 },
  headerTitle: { color: 'white', fontSize: 18, fontWeight: 'bold' },
  headerSub: { color: '#E0F2F1', fontSize: 12 },
  
  msgBubble: { maxWidth: '75%', padding: 12, borderRadius: 15, marginBottom: 10 },
  userBubble: { backgroundColor: '#00838F', borderBottomRightRadius: 2 },
  
  // FIXED INPUT CONTAINER - No Absolute Positioning
  inputContainer: { 
    flexDirection: 'row', 
    padding: 10, 
    alignItems: 'center', 
    borderTopWidth: 1 
  },
  input: { flex: 1, padding: 12, borderRadius: 25, marginRight: 10 },
  sendBtn: { width: 45, height: 45, borderRadius: 25, justifyContent: 'center', alignItems: 'center' }
});