"use client"

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { v4 as uuidv4 } from "uuid";


interface userCounter {
    isOpen: boolean;
    onclose: () => void;
    onopen: () => void;
};

interface useChat {
  id: string;
  name: string
  lastmesaage: string;
  time: string;
  unread: number;
  avatar: string;
}

interface useChat {
  id: string;
  name: string;
  lastmesaage: string;
  time: string;
  unread: number;
  avatar: string;
}

interface useUserIdInterface {
  userId: string | null;
  setUserId: (id: string) => void;
}

type ChatStore = {
  selectedChat: useChat;
  setSelectedChat: (chat: Partial<useChat>) => void;
};

interface WsState {
  ws: string | null;   // just a placeholder value
  setWs: (ws: string) => void;
}

type StatusType = "connecting" | "connected" | "disconnected";

interface StatusState {
  status: StatusType;
  setStatus: (newStatus: StatusType) => void;
}

interface User {
   
}


export const userCounterStore = create<userCounter>((set) => ({
  isOpen: false,
  onclose: () => set(() => ({ isOpen: false })),
  onopen: () => set(() => ({ isOpen: true }))
}));


export const useChatStore = create<ChatStore>((set) => ({
  selectedChat: {
    id: uuidv4(),
    name: "",
    lastmesaage: "",
    time: "",
    unread: 0,
    avatar: "",
  },
  setSelectedChat: (chat) =>
    set((state) => ({
      selectedChat: { ...state.selectedChat, ...chat }, 
    })),
}));

export const useUserId = create<useUserIdInterface>()(
  persist(
    (set) => ({
      userId: null,
      setUserId: (id) => set({ userId: id }),
    }),
    { name: "user-storage" }
  )
);


export const useWsStore = create<WsState>()(
  persist(
    (set) => ({
      ws: null,
      setWs: (ws) => set({ ws }),
    }),
    {
      name: "ws-storage", // localStorage key
    }
  )
);


export const useStatusStore = create<StatusState>()(
  persist(
    (set) => ({
      status: "connecting", // default
      setStatus: (newStatus) => set({ status: newStatus }),
    }),
    {
      name: "status-storage", // key in localStorage
    }
  )
);
//  id: string;
//   contactId: string;
//   ownerId: string;
//   phone: string;
//   customName: string
//   name: string;
//   lastMessage: string;
//   time: string;
//   unread: number;
//   avatar: string
// }

interface UserContact {
  contactId: string;
  ownerId: string;
  phone: string;
  customName: string
  lastMessage: string;
  time: string;
  unread: number;
  avatar: string
  
}

interface UserContactStore {
  contacts: UserContact[];
  addContact: (contact: UserContact) => void;
  setContacts: (contacts: UserContact[]) => void;
  clearContacts: () => void;
}

export interface ChatMessage {
  id: string;             // unique ID
  senderId: string;       // who sent the message
  receiverId: string;     // who receives
  text: string;           // actual message
  time: string;           // formatted time e.g. "03:55"
  isMe: boolean;      // true if current user is sender
  sender: string;
}

interface UserMessagesState {
  messages: Record<string, ChatMessage[]>; 
  addMessage: (userId: string, message: ChatMessage) => void;
  setMessages: (userId: string, newMessages: ChatMessage[]) => void;
  clearMessages: () => void;
}

export const useUserContact = create<UserContactStore>()(
  persist(
    (set) => ({
      contacts: [],

      // ➕ Add a new contact
      addContact: (contact) =>
        set((state) => ({
          contacts: [...state.contacts, contact],
        })),

      // 🔄 Replace all contacts
      setContacts: (contacts) => set({ contacts }),

      // 🗑 Clear contacts
      clearContacts: () => set({ contacts: [] }),
    }),
    {
      name: "userContacts", // key for localStorage
    }
  )
);

export const useUserMessages = create<UserMessagesState>()(
  persist(
    (set) => ({
      messages: {}, // { userId: [message, message, ...] }

      // ➕ Add a message
      addMessage: (userId, message) =>
        set((state) => {
          const userMessages = state.messages[userId] || [];
          return {
            messages: {
              ...state.messages,
              [userId]: [...userMessages, message],
            },
          };
        }),

      // 🔄 Replace all messages of a user
      setMessages: (userId, newMessages) =>
        set((state) => ({
          messages: {
            ...state.messages,
            [userId]: newMessages,
          },
        })),

      // 🗑 Clear all messages
      clearMessages: () => set({ messages: {} }),
    }),
    { name: "userMessages" }
  )
);