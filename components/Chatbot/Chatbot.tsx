"use client";
import { useState } from "react";
import ChatIcon from "./ChatIcon";
import ChatWindow from "./ChatWindow";
import styles from "./styles.module.css";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? (
        <div className="animate-fade-in-up">
          <ChatWindow onClose={() => setIsOpen(false)} />
        </div>
      ) : (
        <div className="animate-fade-in">
          <ChatIcon onClick={() => setIsOpen(true)} />
        </div>
      )}
    </div>
  );
}
