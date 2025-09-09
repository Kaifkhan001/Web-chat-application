"use client";
import { Chat } from "@/types";
import { useEffect, useState } from "react";

type ContactItemProps = {
  chat: Chat;
  selected?: boolean;
  onSelect: (chat: Chat) => void;
};



export default function ContactItem({ chat, selected, onSelect }: ContactItemProps) {
  const [isMobileView, setIsMobileView] = useState(true);

  useEffect(() => {
      const handleResize = () => {
        setIsMobileView(window.innerWidth < 768);
      };
      handleResize();
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }, []);
  return (
    <div
      className={`flex items-center w-full py-4 px-2 border-b border-gray-700 cursor-pointer hover:bg-gray-700   ${
        selected ? "bg-gray-700" : ""
      }`}
      onClick={() => onSelect(chat)}
    >
      <div className="relative">
        <img
          src={chat.avatar}
          alt={chat.customName}
          className="w-12 h-12 rounded-full object-cover bg-red-800
          "
        />
        {chat.unread > 0 && (
          <span className="absolute -top-1 -right-1 bg-indigo-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
            {chat.unread}
          </span>
        )}
      </div>
      <div className="ml-3 flex-1">
        <div className="flex justify-between items-center ">
          <h3 className="font-medium">{chat.customName}</h3>
          <span className="text-xs text-gray-400">{chat.time}</span>
        </div>
        <p className="text-sm text-gray-400 truncate">{chat.lastMessage.length > (isMobileView ? 40 : 20) ? (chat.lastMessage.slice(0,isMobileView ? 40 : 20) + "....") : (chat.lastMessage)}</p>
      </div>
    </div>
  );
}
