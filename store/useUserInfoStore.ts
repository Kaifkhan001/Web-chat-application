import { Chat } from "@/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type Contact = {
  id: string;
  customName?: string | null;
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
  visibleContacts: Chat[];
  loading: boolean;
  fetchUser: (userId: string | undefined) => Promise<void>;
  loadMoreContacts: () => void;
};

export const useUserInfoStore = create<State>()(
  persist(
    (set, get) => ({
      user: null,
      contacts: [],
      visibleContacts: [],
      loading: false,

      // Prisma can only run server-side — call the API route instead
      fetchUser: async (userId: string | undefined) => {
        if (!userId) throw new Error("UserId not found!");
        set({ loading: true });
        try {
          const res = await fetch("/api/getContacts", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id: userId }),
          });
          const json = await res.json();
          const data: User = json.contact;

          set({
            user: data,
            contacts: data.contacts,
            visibleContacts: data.contacts.slice(0, 5),
            loading: false,
          });

          setTimeout(() => {
            set({ visibleContacts: data.contacts });
          }, 1500);
        } catch (err) {
          console.error("Failed to fetch user:", err);
          set({ loading: false });
        }
      },

      loadMoreContacts: () => {
        const { contacts, visibleContacts } = get();
        const next = contacts.slice(0, visibleContacts.length + 5);
        set({ visibleContacts: next });
      },
    }),
    { name: "user-store" }
  )
);
