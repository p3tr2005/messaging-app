'use client';

import { useState, type FormEvent } from 'react';
import { SendHorizontal, Loader2 } from 'lucide-react';
import { Input } from '@/ui/components/input';
import { Button } from '@/ui/components/button';
import { useChatContext } from '@/ui/provider/chat-context';

type Props = {
  userId: string;
  userName: string; // Tambahkan ini agar pesan punya nama pengirim
};

export default function MessageInput({ userId, userName }: Props) {
  // Mengambil state global dari ChatContext
  const { sendMessage, isConnected } = useChatContext();
  const [input, setInput] = useState('');

  const handleSend = (e: FormEvent) => {
    e.preventDefault();

    // Validasi: pesan tidak boleh kosong dan socket harus terhubung
    if (!input.trim() || !isConnected) return;

    // Kirim objek yang sesuai dengan skema Elysia kamu
    sendMessage(input, userId, userName);

    // Reset input setelah kirim
    setInput('');
  };

  return (
    <div className="relative mx-auto w-full max-w-3xl">
      <form onSubmit={handleSend} className="relative flex items-center gap-2">
        <div className="relative flex-1">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            name="message"
            disabled={!isConnected}
            placeholder={isConnected ? 'Message #general...' : 'Connecting to server...'}
            className="bg-muted/50 focus-visible:ring-ring h-12 border-none pr-12 focus-visible:ring-1"
          />

          {/* Indikator Loading atau Tombol Kirim */}
          <div className="absolute top-1/2 right-1 -translate-y-1/2">
            {!isConnected ? (
              <div className="text-muted-foreground animate-spin p-2">
                <Loader2 className="h-5 w-5" />
              </div>
            ) : (
              <Button
                type="submit"
                size="icon"
                variant="ghost"
                disabled={!input.trim()}
                className="text-muted-foreground hover:text-primary transition-colors hover:bg-transparent"
              >
                <SendHorizontal className={`h-5 w-5 ${input.trim() ? 'text-primary' : ''}`} />
              </Button>
            )}
          </div>
        </div>
      </form>

      <div className="mt-2 flex items-center justify-between px-1">
        <p className="text-muted-foreground text-[10px] font-medium tracking-widest uppercase">
          {isConnected ? (
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
              Online
            </span>
          ) : (
            <span className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-yellow-500" />
              Connecting
            </span>
          )}
        </p>
        <p className="text-muted-foreground text-[10px] italic">
          Press <kbd className="bg-muted rounded border px-1 font-sans">Enter</kbd> to send
        </p>
      </div>
    </div>
  );
}
