import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface UserContact {
  contactId: string; //
  ownerId: string; //
  phone: string; //
  customName: string //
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


export const useUserContact = create<UserContactStore>()(
  (set) => ({           // 👈 no persist wrapper
    contacts: [],
    addContact: (contact) =>
      set((state) => ({
        contacts: [...(state.contacts || []), contact],
      })),
    setContacts: (contacts) => set({ contacts }),
    clearContacts: () => set({ contacts: [] }),
  })
);