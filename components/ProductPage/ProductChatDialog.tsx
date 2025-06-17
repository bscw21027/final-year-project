"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// Dynamically import the ChatPage to avoid SSR issues
const ChatPage = dynamic(() => import("@/app/chat/page"), { ssr: false });

export default function ProductChatDialog({ open, onClose, productId, customerId }: { open: boolean; onClose: () => void; productId: string; customerId: string }) {
  const [roomId, setRoomId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open && productId && customerId) {
      setLoading(true);
      setError(null);
      fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ productId, customerId }),
      })
        .then(res => res.json())
        .then(data => {
          if (data.roomId) setRoomId(data.roomId);
          else setError(data.error || 'Could not create/find chat room.');
        })
        .catch(() => setError('Could not connect to chat service.'))
        .finally(() => setLoading(false));
    }
  }, [open, productId, customerId]);

  if (!open) return null;
  return (
    <div className="flex flex-col w-80 h-[500px] bg-white rounded-lg shadow-xl overflow-hidden border border-gray-200 relative">
      {/* Header */}
      <div className="flex justify-between items-center p-4 bg-chat-bg text-white">
        <h3 className="font-semibold">Chat with Seller</h3>
        <button onClick={onClose} className="text-white hover:text-gray-200 text-xl" aria-label="Close">
          ×
        </button>
      </div>
      {/* Chat body */}
      <div className="flex-1 p-4 overflow-y-auto">
        {loading && <div className="text-center text-gray-500">Loading chat...</div>}
        {error && <div className="text-center text-red-500">{error}</div>}
        {roomId && <ChatPage roomId={roomId} />}
      </div>
    </div>
  );
}
