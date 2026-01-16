'use client';

import { useEffect, useRef } from 'react';
import { ScrollArea } from '@/ui/components/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/ui/components/avatar';
import { useChatContext } from '@/ui/provider/chat-context';

export default function MessageList() {
  // Mengambil messages dari context (bukan hook useChat langsung)
  const { messages } = useChatContext();

  // Ref untuk mendeteksi elemen paling bawah
  const bottomRef = useRef<HTMLDivElement>(null);

  // Fungsi untuk scroll otomatis ke pesan terbaru
  const scrollToBottom = () => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]); // Berjalan setiap kali array messages bertambah

  return (
    <ScrollArea className="bg-background h-full w-full">
      <div className="mx-auto flex max-w-3xl flex-col gap-6 p-6">
        {messages.length === 0 ? (
          <div className="text-muted-foreground flex h-40 items-center justify-center text-sm italic">
            Belum ada pesan. Mulai percakapan...
          </div>
        ) : (
          messages.map((msg, idx) => (
            <div
              key={idx}
              className="group hover:bg-muted/30 flex items-start gap-4 rounded-lg p-1 transition-colors"
            >
              <Avatar className="h-10 w-10 border shadow-sm">
                <AvatarImage src={msg.userImage} />
                <AvatarFallback className="bg-primary text-primary-foreground text-xs font-bold">
                  {msg.userName?.substring(0, 2).toUpperCase() || '??'}
                </AvatarFallback>
              </Avatar>

              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="text-foreground text-sm font-bold tracking-tight">
                    {msg.userName}
                  </span>
                  <span className="text-muted-foreground text-[10px]">
                    {msg.createdAt
                      ? new Date(msg.createdAt).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })
                      : ''}
                  </span>
                </div>
                <p className="text-foreground/90 wrap-break-words text-sm leading-relaxed">
                  {msg.text}
                </p>
              </div>
            </div>
          ))
        )}

        {/* Anchor point untuk scroll otomatis */}
        <div ref={bottomRef} className="h-1" />
      </div>
    </ScrollArea>
  );
}
