"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import ContactItem from "@/components/ui/ContactItem";
import ChatHeader from "@/components/ui/ChatHeader";
import ChatMessages from "@/components/ui/ChatMessages";
import ChatInput from "@/components/ui/ChatInput";
import { Chat } from "@/types";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChatMessage, useUserMessages } from "@/store/useUserstore";
import { useUserContact, UserContact } from "@/store/userContactInfo";
import axios from "axios";
import { toast } from "sonner";
import getTime from "@/lib/getTime";

const Dashboard = () => {
  const { data: session, status } = useSession();
  const { addMessage } = useUserMessages();
  const socketRef = useRef<WebSocket | null>(null);

  const [selectedChat, setSelectedChat] = useState<Chat | null>(null);
  const [isMobileView, setIsMobileView] = useState(false);
  const [showChatList, setShowChatList] = useState(true);

  const contacts = useUserContact((state) => state.contacts);
  const setContacts = useUserContact((state) => state.setContacts);

  // Get messages for the currently selected chat (keyed by contactId, not ownerId)
  const selectedChatRef = useRef<Chat | null>(null);
  selectedChatRef.current = selectedChat;

  const allMessages = useUserMessages((state) => state.messages);

  const messages = useMemo(
      () => allMessages[selectedChat?.contactId || ""] || [],
      [allMessages, selectedChat?.contactId]
    );


  // Responsive layout
  useEffect(() => {
    const handleResize = () => {
      setIsMobileView(window.innerWidth < 768);
      if (window.innerWidth >= 768) setShowChatList(true);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Fetch contacts when session is ready
  useEffect(() => {
    if (!session?.user?.id) return;

    const getContacts = async (retries = 3) => {
      try {
        const res = await axios.post("/api/getContacts", { id: session.user.id });
        if (res.status !== 200 && retries > 0) {
          setTimeout(() => getContacts(retries - 1), 1000);
          return;
        }
        const data: UserContact[] = res.data.contact.contacts.map(
          (c: { id: string; ownerId: string; contactId: string; phone: string; customName: string }) => ({
            ...c,
            lastMessage: "Tap to start chatting",
            time: getTime(),
            unread: 0,
            avatar: "/defaultdp.webp",
          })
        );
        setContacts(data || []);
      } catch (error) {
        console.error("Error fetching contacts:", error);
        toast.error("Failed to load contacts");
      }
    };

    getContacts();
  }, [session?.user?.id]);

  // WebSocket connection
  useEffect(() => {
    if (!session?.user?.id) return;

    let retryTimeout: ReturnType<typeof setTimeout> | null = null;
    let ws: WebSocket | null = null;

    const connect = () => {
      ws = new WebSocket("ws://localhost:8080");

      ws.onopen = () => {
        socketRef.current = ws;
        ws?.send(JSON.stringify({ type: "CREATE_USER", userId: session.user.id }));
        console.log("WebSocket connected");
      };

      ws.onmessage = (e) => {
        const data = JSON.parse(e.data);
        // Ignore isAlive boolean responses
        if (typeof data === "boolean") return;

        const incomingMessage: ChatMessage = {
          ...data,
          isMe: false,
        };

        // Key messages by senderId so they appear in the right chat window
        addMessage(data.senderId, incomingMessage);
      };

      ws.onclose = (event) => {
        socketRef.current = null;
        if (event.code !== 1000) {
          retryTimeout = setTimeout(connect, 1500);
        }
      };

      ws.onerror = (e) => {
        console.error("WebSocket error:", e);
      };
    };

    connect();

    return () => {
      if (retryTimeout) clearTimeout(retryTimeout);
      ws?.close(1000);
    };
  }, [session?.user?.id]);

  // Ping to check contact online status every 5 seconds
  useEffect(() => {
    if (!selectedChat || !session?.user?.id) return;

    const interval = setInterval(() => {
      if (socketRef.current?.readyState === WebSocket.OPEN) {
        socketRef.current.send(
          JSON.stringify({
            type: "isAlive",
            payload: {
              contactId: selectedChat.contactId,
              ownerId: session.user.id,
            },
          })
        );
      }
    }, 5000);

    return () => clearInterval(interval);
  }, [selectedChat, session?.user?.id]);

  const handleChatSelect = (chat: Chat) => {
    setSelectedChat(chat);
    if (isMobileView) setShowChatList(false);
    // Mark chat as read
    setContacts(
      contacts.map((c) => (c.contactId === chat.contactId ? { ...c, unread: 0 } : c))
    );
  };

  const handleBackToChats = () => {
    setShowChatList(true);
    setSelectedChat(null);
  };

  const handleSendMessage = (text: string) => {
    if (!session?.user?.id) {
      toast.error("You must be signed in to send messages.");
      return;
    }
    if (!selectedChat) {
      toast.error("Select a chat first.");
      return;
    }

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      senderId: session.user.id,
      receiverId: selectedChat.contactId,
      lastMessage: text,
      text,
      time: getTime(),
      isMe: true,
      sender: session.user.name || "Me",
    };

    // Key by contactId so messages are per-conversation
    addMessage(selectedChat.contactId, newMessage);

    if (socketRef.current?.readyState === WebSocket.OPEN) {
      setSelectedChat((prev) => (prev ? { ...prev, lastMessage: text } : prev));
      socketRef.current.send(
        JSON.stringify({
          type: "dm",
          payload: newMessage,
          userId: selectedChat.contactId,
        })
      );
    } else {
      toast.error("Not connected to chat server. Retrying...");
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-gray-100">
      <div className="flex flex-1 overflow-hidden">
        {(showChatList || !isMobileView) && (
          <div className={`${isMobileView ? "w-full" : "w-1/4"} bg-gray-800 border-r border-gray-700 flex flex-col`}>
            <div className="p-4 border-b border-gray-700">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search chats..."
                  className="w-full bg-gray-700 rounded-lg py-2 px-4 pl-10 text-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
                <svg className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto flex flex-col items-center justify-start">
              {contacts.length > 0 ? (
                contacts.map((chat) => (
                  <ContactItem
                    key={chat.contactId}  // use contactId not customName — names can duplicate
                    chat={chat}
                    selected={selectedChat?.contactId === chat.contactId}
                    onSelect={handleChatSelect}
                  />
                ))
              ) : (
                <motion.div className="mt-24 flex flex-col items-center gap-4 px-4 text-center">
                  <p className="text-gray-400 text-sm">No contacts yet</p>
                  <Link
                    href="/add-contact"
                    className="group relative inline-flex w-auto items-center justify-center overflow-hidden rounded-xl bg-blue-600 px-5 py-3 text-base font-medium shadow-lg shadow-blue-600/20 transition focus:outline-none"
                  >
                    <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                    Add contact
                  </Link>
                </motion.div>
              )}
            </div>
          </div>
        )}

        {(!showChatList || !isMobileView) && (
          <div className={`${isMobileView ? "w-full" : "w-3/4"} flex flex-col bg-gray-900`}>
            {selectedChat ? (
              <>
                <ChatHeader chat={selectedChat} isMobileView={isMobileView} onBack={handleBackToChats} />
                <ChatMessages messages={messages} />
                <ChatInput onSend={handleSendMessage} />
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center bg-gray-900">
                <div className="text-center p-6 max-w-md">
                  <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-gray-800 mb-4">
                    <svg className="h-6 w-6 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-gray-200 mb-2">No chat selected</h3>
                  <p className="text-gray-400">
                    {isMobileView
                      ? "Select a chat from the list to start messaging"
                      : "Select a chat from the sidebar to start messaging"}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
