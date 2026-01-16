// 'use cache';

import { Toaster } from '@/ui/components/sonner';
import '@/ui/styles/globals.css';
import { PropsWithChildren } from 'react';

export default async function RootLayout({ children }: Readonly<PropsWithChildren>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster richColors />
      </body>
    </html>
  );
}
