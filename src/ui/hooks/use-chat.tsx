'use client';

import { useEffect, useState, useRef, useCallback } from 'react';
import { treaty } from '@elysiajs/eden';
import { app } from '../../../server';

// Inisialisasi Eden Treaty
const client = treaty<typeof app>('localhost:3001');

export function useChat() {
  const [messages, setMessages] = useState<any[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const chatRef = useRef<any>(null);

  useEffect(() => {
    // Membuka koneksi WebSocket via Eden
    const chat = client.user.chat.subscribe();
    chatRef.current = chat;

    chat.on('open', () => {
      console.log('✅ Connected via Eden');
      setIsConnected(true);
    });

    chat.on('message', (event) => {
      // Eden otomatis memberikan object yang sudah ter-parse
      const messageData = event.data;
      setMessages((prev) => [...prev, messageData]);
    });

    chat.on('close', () => {
      console.log('ℹ️ Connection closed');
      setIsConnected(false);
    });

    return () => {
      chat.close();
    };
  }, []);

  const sendMessage = useCallback(
    (text: string, userId: string, userName: string) => {
      if (chatRef.current && isConnected) {
        // Eden akan memberikan error TS jika payload tidak sesuai t.Object di server
        chatRef.current.send({
          text,
          userId,
          userName,
          id: crypto.randomUUID(), // Jika server butuh ID dari client
          createdAt: new Date().toISOString(),
        });
      }
    },
    [isConnected]
  );

  return { messages, sendMessage, isConnected };
}
