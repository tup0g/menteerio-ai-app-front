import { create } from 'zustand';
import { generateId } from '../utils/generateId';

export interface IMessage {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  createdAt: number;
}

export interface IChat {
  id: string;
  title: string;
  messages: IMessage[];
  createdAt: number;
}

interface ChatState {
  chats: IChat[];
  currentChatId: string | null; 
  
  // Actions
  startNewChat: () => void;
  selectChat: (id: string) => void;
  addMessage: (text: string, sender: 'user' | 'ai') => void;
  renameChat: (id: string, newTitle: string) => void;
  deleteChat: (id: string) => void;
}

export const useChatStore = create<ChatState>((set, get) => ({
  chats: [],
  currentChatId: null,

  startNewChat: () => {
    set({ currentChatId: null });
  },

  selectChat: (id) => {
    set({ currentChatId: id });
  },

  addMessage: (text, sender) => {
    const { chats, currentChatId } = get();
    
    // 1. Якщо це повідомлення в існуючий чат
    if (currentChatId) {
      const updatedChats = chats.map(chat => {
        if (chat.id === currentChatId) {
          return {
            ...chat,
            messages: [...chat.messages, { id: generateId(), text, sender, createdAt: Date.now() }]
          };
        }
        return chat;
      });
      set({ chats: updatedChats });
    } 
    // 2. Якщо це ПЕРШЕ повідомлення (створюємо новий чат)
    else {
      const newChatId = generateId();
      const newTitle = text.slice(0, 30) + (text.length > 30 ? '...' : ''); // Назва = перші 30 символів
      
      const newChat: IChat = {
        id: newChatId,
        title: newTitle,
        messages: [{ id: generateId(), text, sender, createdAt: Date.now() }],
        createdAt: Date.now(),
      };

      set({ 
        chats: [newChat, ...chats], // Додаємо новий чат на початок списку
        currentChatId: newChatId 
      });
    }
  },

  renameChat: (id, newTitle) => {
    const { chats } = get();
    set({
      chats: chats.map(chat => chat.id === id ? { ...chat, title: newTitle } : chat)
    });
  },

  deleteChat: (id) => {
    const { chats, currentChatId } = get();
    const newChats = chats.filter(c => c.id !== id);
    // Якщо видалили активний чат, скидаємо на "Новий чат"
    const newCurrentId = currentChatId === id ? null : currentChatId;
    
    set({ chats: newChats, currentChatId: newCurrentId });
  }
}));