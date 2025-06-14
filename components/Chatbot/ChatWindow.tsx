"use client";
import { useState, useRef, useEffect } from "react";
import { FiSend, FiX } from "react-icons/fi";

type Message = {
  text: string;
  sender: "user" | "bot";
};

export default function ChatWindow({ onClose }: { onClose: () => void }) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = { text: inputValue, sender: "user" };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chatbot", {
        // Changed to use Next.js API route
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: inputValue,
          conversation_id: "some-session-id", // Generate/store this properly in production
        }),
      });

      const data = await response.json();
      setMessages((prev) => [...prev, { text: data.response, sender: "bot" }]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          text: "Sorry, I'm having trouble connecting to the server.",
          sender: "bot",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col w-80 h-[500px] bg-white rounded-lg shadow-xl overflow-hidden">
      {/* Header */}
      <div className="flex justify-between items-center p-4 bg-chat-bg text-white">
        <h3 className="font-semibold">NexSell Assistant</h3>
        <button onClick={onClose} className="text-white hover:text-gray-200">
          <FiX className="w-5 h-5" />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto">
        {messages.length === 0 ? (
          <div className="text-center text-gray-500 p-4">
            <h2 className="font-bold text-lg mb-2">
              Welcome to NexSell Assistant!
            </h2>
            <p className="mb-3">
              Ask me about products, deals, or anything else.
            </p>
            <p className="text-sm mb-1">Try questions like:</p>
            <ul className="text-sm text-left list-disc pl-5 space-y-1">
              <li>&quot;What running shoes do you have?&quot;</li>
              <li>&quot;Show me discounted furniture&quot;</li>
              <li>&quot;Recommend skincare products&quot;</li>
            </ul>
          </div>
        ) : (
          messages.map((msg, index) => (
            <div
              key={index}
              className={`mb-3 p-3 rounded-lg max-w-[80%] text-sm ${
                msg.sender === "user"
                  ? "ml-auto bg-blue-100 text-blue-900"
                  : "mr-auto bg-gray-100 text-gray-900"
              }`}
            >
              {msg.text.split("\n").map((line, i) => (
                <span key={i}>
                  {line}
                  <br />
                </span>
              ))}
            </div>
          ))
        )}
        {isLoading && (
          <div className="mr-auto p-3 bg-gray-100 text-gray-900 rounded-lg max-w-[80%]">
            <div className="flex space-x-1">
              <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce"></div>
              <div
                className="w-2 h-2 rounded-full bg-gray-400 animate-bounce"
                style={{ animationDelay: "0.2s" }}
              ></div>
              <div
                className="w-2 h-2 rounded-full bg-gray-400 animate-bounce"
                style={{ animationDelay: "0.4s" }}
              ></div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form onSubmit={handleSubmit} className="p-3 border-t border-gray-200">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
            placeholder="Type your message..."
            disabled={isLoading}
            className="flex-1 p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-gray-300 focus:border-transparent text-gray-900 disabled:bg-gray-100"
          />
          <button
            type="submit"
            disabled={isLoading || !inputValue.trim()}
            className={`p-2 rounded transition-colors ${
              isLoading || !inputValue.trim()
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-chat-bg hover:bg-chat-bg-hover"
            } text-white`}
          >
            <FiSend className="w-5 h-5" />
          </button>
        </div>
      </form>
    </div>
  );
}
