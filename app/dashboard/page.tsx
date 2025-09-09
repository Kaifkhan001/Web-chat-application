"use client";
import { useEffect, useRef, useState } from "react";
import Head from "next/head";
import ContactItem from "@/components/ui/ContactItem";
import ChatHeader from "@/components/ui/ChatHeader";
import ChatMessages from "@/components/ui/ChatMessages";
import ChatInput from "@/components/ui/ChatInput";
import { Chat, Message } from "@/types";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { motion } from "framer-motion";
import prisma from "@/lib/prisma";
import { ChatMessage, useUserContact, useUserMessages } from "@/store/useUserstore";
import axios from "axios";
import { toast } from "sonner";
import getTime from "@/lib/getTime";
import { closeWebsocket, createWebsocket } from "@/hooks/createWebsocket";


const Dashboard = () => {
  const { data: session, status } = useSession();
  const { addMessage } = useUserMessages();
  const messages = useUserMessages((state) => state.messages[session?.user.id || ""])
  const socketRef = useRef< WebSocket | null>(null);

  useEffect(() => {
    if (!session?.user?.id) return; // wait until session exists

    socketRef.current = createWebsocket(session.user.id, (msg) => {
       console.log("Message data:- ", msg.data);
    });
    

    socketRef.current.onopen = () => {
      console.log("Connected, readyState:", socketRef.current?.readyState); // should be 1
    };

    return () => {
      closeWebsocket();
    };
  }, [session?.user.id]); 


  const [selectedChat, setSelectedChat] = useState<Chat | null>(null);
  const [isMobileView, setIsMobileView] = useState(false);
  const [showChatList, setShowChatList] = useState(true);
  const addContact = useUserContact((state) => state.addContact);
  const contacts = useUserContact((state) => state.contacts);
  const setContacts = useUserContact((state) => state.setContacts);

 
  

  useEffect(() => {
    const handleResize = () => {
      setIsMobileView(window.innerWidth < 768);
      if (window.innerWidth >= 768) setShowChatList(true);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
   console.log("messages:- ", messages);
  }, [messages])
  


  const handleChatSelect = (chat: Chat) => {
    setSelectedChat(chat);
    if (isMobileView) setShowChatList(false);
    setContacts(contacts.map((c) => (c.contactId === chat.contactId ? { ...c, unread: 0 } : c)));
  };
  

  const handleBackToChats = () => {
    setShowChatList(true);
    setSelectedChat(null);
  }

  useEffect(() => {
  if (!session?.user.id) return;
  // setSocket(createWebsocket(session.user.id));

  const getContacts = async (retries = 3) => {
    try {
      const res = await axios.post("/api/getContacts", { userId: session.user.id });
      console.log(res);
      
      if (res.data.status !== 200 && retries > 0) {
        setTimeout(() => getContacts(retries - 1), 1000); // retry with limit
        return;
      }

      setContacts(res.data.contact || []);
    } catch (error) {
      console.error("Error fetching contacts:", error);
    }
  };

  getContacts();
}, [session?.user.id]);

useEffect(() => {
  if(!socketRef.current) return;
  socketRef.current.onmessage = (event) => {
  const msg = JSON.parse(event.data);
  console.log("Message coming from the frontend:- ", msg);
  if (msg.type === "dm") {
  console.log("Direct message from:", msg.fromUserId, "says:", msg.text);
  addMessage(session?.user.id as string,  msg.payload);
  }
  }
}, [socketRef.current])


  

  const handleSendMessage = (text: string) => {
    if(!session?.user.id){
      toast.error("First Logg-in");
      return;
    }
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      senderId: session.user.id,
      receiverId: selectedChat?.contactId || "",
      text,
      time: getTime(),
      isMe: true,
      sender: selectedChat?.customName || "Default name"
    };
    addMessage(session?.user.id as string, newMessage); 
    console.log("now going to send a backend message:- ", session.user.id, text);
    console.log("socket dets:- ", socketRef.current);
    console.log("True or false:- ", WebSocket?.OPEN == socketRef.current?.readyState);
    console.log("True or false:- ", socketRef.current?.OPEN == socketRef.current?.readyState);
// For debugging
console.log('OPEN constant:', WebSocket.OPEN, 'readyState:', socketRef.current?.readyState);
console.log("Is socket exists:- ", socketRef.current);

   if(socketRef.current?.readyState === WebSocket.OPEN){
     socketRef.current?.send(JSON.stringify({
      type: "dm",
      userId: session.user.id,
      payload: text
    }));
   }else{
    console.log("Connection state:- ", socketRef.current?.readyState);
   }
  };

  return (
    <div className="flex flex-col h-screen bg-gray-900 text-gray-100">
      <Head>
        <title>Chat App</title>
        <meta name="description" content="Responsive chat application" />
      </Head>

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
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto  flex flex-col items-center justify-start min-w-[120px] ">
              { contacts.length >= 1 ? (contacts.map((chat) => (
                <ContactItem
                  key={chat.time}
                  chat={chat}
                  selected={selectedChat?.contactId === chat.contactId}
                  onSelect={handleChatSelect}
                />
              ))) : ( <motion.button
              type="submit"
            className="group mt-24 relative inline-flex w-2/4 items-center justify-center overflow-hidden rounded-xl bg-blue-600 px-5 py-3 text-base font-medium shadow-lg shadow-blue-600/20 transition focus:outline-none disabled:opacity-70 cursor-pointer"
            >
              {/* shine */}
              <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
              <span className="flex items-center gap-2">
                {
                  <Link href={'/add-contact'} onClick={() => console.log("Add contact button clicked")}>Add contact</Link>
                }
              </span>
            </motion.button>)}
            </div>
          </div>
        )}

        {(!showChatList || !isMobileView) && (
          <div className={`${isMobileView ? "w-full" : "w-3/4"} flex flex-col bg-gray-900`}>
            {selectedChat ? (
              <>
                <ChatHeader chat={selectedChat} isMobileView={isMobileView} onBack={handleBackToChats} />
                <ChatMessages messages={messages || []} />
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
                    {isMobileView ? "Select a chat from the list to start messaging" : "Select a chat from the sidebar to start messaging"}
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
