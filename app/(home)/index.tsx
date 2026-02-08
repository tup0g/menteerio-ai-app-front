import { useState } from 'react';
import { View, Text, TextInput, FlatList, TouchableOpacity, StyleSheet, SafeAreaView, KeyboardAvoidingView, Platform } from 'react-native';

export default function ChatScreen() {
  const [message, setMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([
    { id: '1', text: 'Привіт! Я Menteerio AI. Чим можу допомогти?', sender: 'ai' }
  ]);

  const sendMessage = () => {
    if (!message.trim()) return;
    
    // Додаємо твоє повідомлення
    const newMsg = { id: Date.now().toString(), text: message, sender: 'user' };
    setChatHistory(prev => [...prev, newMsg]);
    setMessage('');

    // Імітація відповіді (пізніше підключимо реальну)
    setTimeout(() => {
        setChatHistory(prev => [...prev, { id: Date.now().toString() + 'ai', text: 'Це поки що заглушка, але скоро я стану розумним!', sender: 'ai' }]);
    }, 1000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>New Chat</Text>
      </View>

      <FlatList
        data={chatHistory}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.chatContainer}
        renderItem={({ item }) => (
          <View style={[styles.messageBubble, item.sender === 'user' ? styles.userBubble : styles.aiBubble]}>
            <Text style={[styles.messageText, item.sender === 'user' ? styles.userText : styles.aiText]}>
              {item.text}
            </Text>
          </View>
        )}
      />

      <KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "height"} keyboardVerticalOffset={10}>
        <View style={styles.inputArea}>
          <TextInput
            style={styles.input}
            placeholder="Message Menteerio..."
            value={message}
            onChangeText={setMessage}
          />
          <TouchableOpacity onPress={sendMessage} style={styles.sendButton}>
            <Text style={styles.sendIcon}>↑</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { padding: 15, borderBottomWidth: 1, borderBottomColor: '#eee', alignItems: 'center' },
  headerTitle: { fontWeight: '600', fontSize: 16 },
  chatContainer: { padding: 15, paddingBottom: 100 },
  messageBubble: { padding: 12, borderRadius: 12, marginBottom: 10, maxWidth: '80%' },
  userBubble: { alignSelf: 'flex-end', backgroundColor: '#10a37f' },
  aiBubble: { alignSelf: 'flex-start', backgroundColor: '#f0f0f0' },
  messageText: { fontSize: 16, lineHeight: 22 },
  userText: { color: '#fff' },
  aiText: { color: '#000' },
  inputArea: { flexDirection: 'row', padding: 10, borderTopWidth: 1, borderTopColor: '#eee', alignItems: 'center' },
  input: { flex: 1, backgroundColor: '#f9f9f9', borderRadius: 20, padding: 10, paddingHorizontal: 15, fontSize: 16, maxHeight: 100 },
  sendButton: { marginLeft: 10, backgroundColor: '#ccc', width: 35, height: 35, borderRadius: 17.5, justifyContent: 'center', alignItems: 'center' },
  sendIcon: { fontSize: 20, color: '#fff', fontWeight: 'bold' }
});