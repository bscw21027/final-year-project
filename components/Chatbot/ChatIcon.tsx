"use client";
import { FaRobot } from "react-icons/fa";
import { RiRobot2Fill } from "react-icons/ri";

export default function ChatIcon({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center justify-center w-14 h-14 rounded-full bg-chat-bg text-white shadow-lg hover:bg-chat-bg-hover transition-all hover:scale-110"
      aria-label="Open chat"
    >
      <RiRobot2Fill className="w-7 h-7" />
    </button>
  );
}
