import SignOut from '@/ui/components/sign-out';
import MessageList from '@/ui/components/message-list';
import MessageInput from '@/ui/components/message-input';
import { Suspense } from 'react';
import { ChatProvider } from '@/ui/provider/chat-context';
import { auth } from '@/auth';

export default async function HomePage() {
  const session = await auth.getSession();

  return (
    <main className="bg-background flex h-screen flex-col">
      {/* Header */}
      <header className="flex h-16 shrink-0 items-center justify-between border-b px-8 tracking-tight">
        <h1 className="text-xl">Discord</h1>
        <Suspense fallback="Load..">
          <SignOut />
        </Suspense>
      </header>

      <ChatProvider>
        {/* Messages Area */}
        <section className="h-full flex-1 overflow-hidden">
          <Suspense fallback={<div className="p-8">Loading messages...</div>}>
            <MessageList />
          </Suspense>
        </section>

        {/* Input Area */}
        <footer className="border-t p-4">
          <MessageInput userId={session!.user.id} userName={session!.user.name} />
        </footer>
      </ChatProvider>
    </main>
  );
}
