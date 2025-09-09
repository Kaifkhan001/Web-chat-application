// store/useUserStore.ts
import prisma from "@/lib/prisma";
import { Chat } from "@/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type Contact = {
  id: string;
  customName?: string | null;
  contact: {
    id: string;
    name: string;
    phone: string;
    avatar: string;
  };
};

type User = {
  id: string;
  name: string;
  phone: string;
  email: string;
  avatar: string;
  contacts: Chat[];
};

type State = {
  user: User | null;
  contacts: Contact[];
  visibleContacts: Chat[]; // first 5 shown
  loading: boolean;

  fetchUser: (userId: string | undefined) => Promise<void>;
  loadMoreContacts: () => void; // lazy load handler
};

export const useUserInfoStore = create<State>()(
  persist(
    (set, get) => ({
      user: null,
      contacts: [],
      visibleContacts: [],
      loading: false,

      fetchUser: async (userId: string |  undefined) => {
        if(!userId) throw new Error("UserId Not found!!");
        set({ loading: true });
        try {
          const res = await prisma.user.findMany({
            
          })
          const data: User = await res.json();

          // First 5 contacts shown immediately
          set({
            user: data,
            contacts: data.contacts,
            visibleContacts: data.contacts.slice(0, 5),
            loading: false,
          });

          // Lazy load behind the scenes
          setTimeout(() => {
            set({ visibleContacts: data.contacts });
          }, 1500); // background load delay (you can tweak)
        } catch (err) {
          console.error("❌ Failed to fetch user:", err);
          set({ loading: false });
        }
      },

      loadMoreContacts: () => {
        const { contacts, visibleContacts } = get();
        const next = contacts.slice(0, visibleContacts.length + 5);
        set({ visibleContacts: next });
      },
    }),
    {
      name: "user-store", // key in localStorage
    }
  )
);
