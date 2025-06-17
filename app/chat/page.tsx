"use client";

import { useEffect, useState, useRef } from "react";
import { io, Socket } from "socket.io-client";
import { FiSend } from "react-icons/fi";

interface ChatMessage {
  msg: string;
  roomId: string;
  timestamp?: string;
}

export default function ChatPage({ roomId = "" }: { roomId?: string }) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const socketRef = useRef<Socket | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Trigger the socket server once (important for Next.js)
    fetch('/api/sockets/socketio');

    // Connect to the correct socket.io path
    const socket = io({
      path: '/api/sockets/socketio',
    });

    socketRef.current = socket;

    // Join the room on connect
    socket.on('connect', () => {
      socket.emit('join-room', roomId);
    });

    socket.on('new-message', (data: ChatMessage | string) => {
      if (typeof data === 'string') {
        setMessages(prev => [...prev, { msg: data, roomId, timestamp: new Date().toISOString() }]);
      } else if (data && typeof data === 'object' && 'msg' in data) {
        setMessages(prev => [...prev, { ...data, timestamp: data.timestamp || new Date().toISOString() }]);
      }
    });

    return () => {
      socket.disconnect();
    };
  }, [roomId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    if (!input.trim() || !socketRef.current) return;
    socketRef.current.emit('send-message', { msg: input, roomId });
    setInput("");
  };

  return (
    <div className="flex flex-col w-full h-full bg-white">
      {/* Messages */}
      <div className="flex-1 px-4 pt-4 pb-0 overflow-y-auto scrollbar-hide">
        {messages.length === 0 ? (
          <div className="text-center text-gray-500 p-4">
            <h2 className="font-bold text-lg mb-2">Start your conversation!</h2>
            <p className="mb-3">Ask the seller anything about this product.</p>
          </div>
        ) : (
          messages.map((message, idx) => {
            const isOwn = message.roomId === roomId;
            return (
              <div key={idx} className={`mb-4 flex flex-col items-${isOwn ? 'end' : 'start'}`}> 
                <div
                  className={`p-3 rounded-lg max-w-[80%] text-sm shadow ${
                    isOwn ? "bg-blue-100 text-blue-900" : "bg-gray-100 text-gray-900"
                  }`}
                  style={{ wordBreak: 'break-word' }}
                >
                  {(message.msg ?? "").split("\n").map((line, i) => (
                    <span key={i}>
                      {line}
                      <br />
                    </span>
                  ))}
                </div>
                {message.timestamp && (
                  <span className={`text-xs text-gray-400 mt-1 ${isOwn ? 'pr-1' : 'pl-2'}`}>
                    {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                )}
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>
      {/* Input */}
      <div className="p-3 border-t border-gray-200">
        <div className="flex gap-2 items-center">
          <input
            className="flex-1 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-300 focus:border-transparent text-gray-900"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && sendMessage()}
            placeholder="Type your message..."
            style={{ minWidth: 0 }}
          />
          <button
            className={`flex items-center justify-center w-10 h-10 rounded-full transition-all ${!input.trim() ? "bg-gray-400 cursor-not-allowed" : "bg-chat-bg hover:bg-chat-bg-hover"} text-white`}
            onClick={sendMessage}
            disabled={!input.trim()}
            aria-label="Send"
            type="button"
          >
            <FiSend className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
