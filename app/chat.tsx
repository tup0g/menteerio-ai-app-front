import React, { useState, useRef, useEffect } from 'react';
import { 
  View, Text, StyleSheet, SafeAreaView, TouchableOpacity, 
  TextInput, FlatList, Animated, Dimensions, Image, KeyboardAvoidingView, Platform, StatusBar, 
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuthStore } from '../store/authStore';
import { useChatStore, IMessage } from '../store/chatStore';
import { Ionicons } from '@expo/vector-icons';
import { Stack } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { LanguageSwitcher } from '../components/LanguageSwitcher';

const SCREEN_WIDTH = Dimensions.get('window').width;
const DRAWER_WIDTH = SCREEN_WIDTH * 0.8;

export default function ChatScreen() {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const handleTextChange = (text: string) => {
    setInput(text);
  };
  const { user, logout } = useAuthStore();
  const { 
    chats, currentChatId, 
    startNewChat, selectChat, addMessage, deleteChat, renameChat 
  } = useChatStore();

  const [input, setInput] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const slideAnim = useRef(new Animated.Value(-DRAWER_WIDTH)).current;

  useEffect(() => {
    Animated.timing(slideAnim, {
      toValue: isMenuOpen ? 0 : -DRAWER_WIDTH,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [isMenuOpen]);

  // Функція відправки
  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userText = input.trim();
    setInput('');
    
    addMessage(userText, 'user');

    setTimeout(() => {
      addMessage(t('emulation_response', { text: userText }), 'ai');
    }, 1000);
  };

  // Отримання поточного чату
  const currentChat = chats.find(c => c.id === currentChatId);

  // Компонент одного повідомлення
  const renderMessage = ({ item }: { item: IMessage }) => (
    <View style={[
      styles.messageBubble, 
      item.sender === 'user' ? styles.userBubble : styles.aiBubble
    ]}>
      <Text style={styles.messageText}>{item.text}</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#171717" />
      <Stack.Screen options={{ headerShown: false }} />

      {/* --- БОКОВЕ МЕНЮ (DRAWER) --- */}
      <Animated.View style={[styles.drawer, { transform: [{ translateX: slideAnim }] }]}>
        <SafeAreaView style={styles.drawerContent}>
          
          {/* 1. Верхня частина: Новий чат */}
          <View style={styles.drawerHeader}>
             {/* Заголовок меню */}
            <View style={styles.drawerTitleRow}>
                <Image source={require('../assets/images/logo.png')} style={styles.menuLogo} />
                <Text style={styles.drawerTitle}>Menteerio</Text>
            </View>

            <TouchableOpacity 
                style={styles.newChatBtn} 
                onPress={() => { startNewChat(); setIsMenuOpen(false); }}
            >
                <Ionicons name="add" size={20} color="#fff" />
                <Text style={styles.newChatText}>{t('new_chat')}</Text>
            </TouchableOpacity>
          </View>

          {/* 2. Середина: Список чатів */}
          <View style={styles.chatsListContainer}>
            <Text style={styles.sectionLabel}>{t('today')}</Text>
            <FlatList
              data={chats}
              keyExtractor={item => item.id}
              renderItem={({ item }) => (
                <TouchableOpacity 
                  style={[styles.chatItem, currentChatId === item.id && styles.activeChatItem]}
                  onPress={() => { selectChat(item.id); setIsMenuOpen(false); }}
                >
                  <Ionicons name="chatbubble-outline" size={16} color="#888" style={{marginRight: 10}} />
                  <Text style={styles.chatItemText} numberOfLines={1}>
                    {item.title}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>

          {/* 3. Низ: Профіль */}
          <View style={styles.userSection}>
            <View style={styles.userInfo}>
              <View style={styles.avatarSmall}>
                <Text style={styles.avatarTextSmall}>
                    {user?.email?.[0].toUpperCase()}
                </Text>
              </View>
              <Text style={styles.userName} numberOfLines={1}>{user?.email}</Text>
            </View>
            <TouchableOpacity onPress={logout}>
                <Ionicons name="log-out-outline" size={24} color="#666" />
            </TouchableOpacity>
          </View>

        </SafeAreaView>
      </Animated.View>

      {/* --- ЗАТЕМНЕННЯ ФОНУ (OVERLAY) --- */}
      {isMenuOpen && (
        <TouchableOpacity 
          style={styles.overlay} 
          activeOpacity={1} 
          onPress={() => setIsMenuOpen(false)} 
        />
      )}

      {/* --- ОСНОВНИЙ ЕКРАН ЧАТУ --- */}
      <View style={styles.mainContent}>
        
        {/* Хедер (Лого + Назва) */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => setIsMenuOpen(true)} style={styles.menuBtn}>
            <Ionicons name="menu" size={28} color="#aaa" />
          </TouchableOpacity>
          
          <Text style={styles.headerTitle}>
            {currentChat ? currentChat.title : t('app_name')}
          </Text>
          
          {/* --- ЗАМІСТЬ пустих View, вставляємо кнопку --- */}
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <LanguageSwitcher />
          </View>
        </View>

        <KeyboardAvoidingView 
            style={{ flex: 1 }}
            behavior={Platform.OS === 'ios' ? 'padding' : undefined} 
            keyboardVerticalOffset={Platform.OS === 'ios' ? insets.top : 0}
        >
        {/* Область переписки */}
        <View style={styles.chatArea}>
            {!currentChat ? (
                // ПОРОЖНІЙ СТАН (НОВИЙ ЧАТ)
                <View style={styles.emptyState}>
                    <View style={styles.logoCircle}>
                        <Image source={require('../assets/images/logo.png')} style={styles.bigLogo} />
                    </View>
                    <Text style={styles.welcomeText}>{t('welcome_chat')}</Text>
                </View>
            ) : (
                // АКТИВНИЙ ЧАТ
                <FlatList
                    data={currentChat.messages}
                    keyExtractor={item => item.id}
                    renderItem={renderMessage}
                    contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
                />
            )}
        </View>

        {/* Поле вводу */}
            <View style={styles.inputWrapper}>
                <TextInput
                    style={styles.input}
                    placeholder={t('input_placeholder')}
                    placeholderTextColor="#666"
                    value={input}
                    onChangeText={handleTextChange}
                    multiline
                />
                <TouchableOpacity 
                    style={[styles.sendBtn, !input.trim() && styles.sendBtnDisabled]} 
                    onPress={handleSend}
                    disabled={!input.trim()}
                >
                    <Ionicons name="arrow-up" size={20} color={!input.trim() ? "#555" : "#fff"} />
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212' },

  // --- DRAWER STYLES ---
  drawer: {
    position: 'absolute', top: 0, bottom: 0, left: 0,
    width: DRAWER_WIDTH, backgroundColor: '#171717',
    zIndex: 10, elevation: 10,
    borderRightWidth: 1, borderRightColor: '#333',
  },
  drawerContent: { flex: 1, justifyContent: 'space-between' },
  
  drawerHeader: { padding: 16 },
  drawerTitleRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  menuLogo: { width: 24, height: 24, marginRight: 10 },
  drawerTitle: { color: '#fff', fontSize: 16, fontWeight: '600' },

  newChatBtn: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#333333',
    padding: 12, borderRadius: 8, justifyContent: 'center', borderWidth: 1, borderColor: '#444'
  },
  newChatText: { color: '#fff', fontWeight: 'bold', marginLeft: 8 },

  chatsListContainer: { flex: 1, paddingHorizontal: 10 },
  sectionLabel: { color: '#666', fontSize: 12, marginBottom: 10, marginLeft: 10, marginTop: 10 },
  chatItem: {
    flexDirection: 'row', alignItems: 'center', padding: 12,
    borderRadius: 8, marginBottom: 4
  },
  activeChatItem: { backgroundColor: '#2A2A2A' },
  chatItemText: { color: '#ddd', fontSize: 14, flex: 1 },

  userSection: {
    padding: 16, borderTopWidth: 1, borderTopColor: '#333',
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between'
  },
  userInfo: { flexDirection: 'row', alignItems: 'center', flex: 1 },
  avatarSmall: {
    width: 32, height: 32, borderRadius: 16, backgroundColor: '#555',
    justifyContent: 'center', alignItems: 'center', marginRight: 10
  },
  avatarTextSmall: { color: '#fff', fontWeight: 'bold' },
  userName: { color: '#fff', fontSize: 14, fontWeight: '600', flex: 1 },

  overlay: {
    position: 'absolute', top: 0, bottom: 0, left: 0, right: 0,
    backgroundColor: 'rgba(0,0,0,0.6)', zIndex: 5
  },

  // --- MAIN CONTENT STYLES ---
  mainContent: { flex: 1, zIndex: 1 },
  
  header: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    padding: 16, borderBottomWidth: 1, borderBottomColor: '#222'
  },
  menuBtn: { padding: 4 },
  headerTitle: { color: '#fff', fontSize: 16, fontWeight: '600', maxWidth: '70%' },

  chatArea: { flex: 1 },
  
  emptyState: { flex: 1, justifyContent: 'center', alignItems: 'center', opacity: 0.8 },
  logoCircle: { 
    width: 60, height: 60, backgroundColor: '#1F1F1F', 
    borderRadius: 30, justifyContent: 'center', alignItems: 'center', marginBottom: 16 
  },
  bigLogo: { width: 30, height: 30 },
  welcomeText: { color: '#fff', fontSize: 20, fontWeight: '600' },

  messageBubble: { maxWidth: '80%', padding: 12, borderRadius: 12, marginBottom: 12 },
  userBubble: { alignSelf: 'flex-end', backgroundColor: '#2A2A2A', borderBottomRightRadius: 2 },
  aiBubble: { alignSelf: 'flex-start', backgroundColor: 'transparent' },
  messageText: { color: '#fff', fontSize: 16, lineHeight: 22 },

  inputWrapper: {
    flexDirection: 'row', alignItems: 'flex-end',
    backgroundColor: '#1E1E1E', margin: 16, borderRadius: 24, padding: 8,
    borderWidth: 1, borderColor: '#333'
  },
  input: {
    flex: 1, color: '#fff', maxHeight: 100, paddingHorizontal: 12,
    fontSize: 16, paddingVertical: 10
  },
  sendBtn: {
    width: 36, height: 36, borderRadius: 18, backgroundColor: '#E0E0E0',
    justifyContent: 'center', alignItems: 'center', marginLeft: 8, marginBottom: 2
  },
  sendBtnDisabled: { backgroundColor: '#333' }
});