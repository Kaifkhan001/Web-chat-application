"use client";
import { useEffect, useRef } from "react";
import { Message } from "@/types";
import { ChatMessage } from "@/store/useUserstore";

type ChatMessagesProps = {
  messages: ChatMessage[];
};

export default function ChatMessages({ messages }: ChatMessagesProps) {
  const endRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  return (
    <div className="flex-1 p-4 overflow-y-auto bg-gray-900">
      <div className="space-y-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.isMe ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-xs md:max-w-md lg:max-w-lg rounded-lg px-4 py-2 ${
                message.isMe ? "bg-indigo-600 text-white" : "bg-gray-700 text-gray-200"
              }`}
            >
              {!message.isMe && (
                <p className="text-xs font-semibold text-indigo-300">{message.sender}</p>
              )}
              <p>{message.text}</p>
              <p className={`text-xs mt-1 text-right ${message.isMe ? "text-indigo-200" : "text-gray-400"}`}>
                {message.time}
              </p>
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>
    </div>
  );
}
