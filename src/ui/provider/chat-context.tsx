'use client';

import { createContext, useContext, ReactNode } from 'react';
import { useChat } from '../hooks/use-chat';

// Buat tipe untuk context
type ChatContextType = ReturnType<typeof useChat>;

const ChatContext = createContext<ChatContextType | null>(null);

export function ChatProvider({ children }: { children: ReactNode }) {
  const chat = useChat(); // Hook ini hanya dipanggil SEKALI di sini
  return <ChatContext.Provider value={chat}>{children}</ChatContext.Provider>;
}

export const useChatContext = () => {
  const context = useContext(ChatContext);
  if (!context) throw new Error('useChatContext must be used within ChatProvider');
  return context;
};
