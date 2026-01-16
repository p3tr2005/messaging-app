import { User } from '@/database/models/user.model';
import { SESSION_KEY } from '@/utils/constants';
import { env } from '@/utils/validator/env.validator';
import { ResponseCookie } from 'next/dist/compiled/@edge-runtime/cookies';
import { cookies } from 'next/headers';
import { cache } from 'react';

import 'server-only';

const cookieOpts = (cookieValue: Session, maxAge = 60 * 60 * 24 * 7) =>
  ({
    name: SESSION_KEY,
    path: '/',
    httpOnly: true,
    value: JSON.stringify(cookieValue),
    secure: env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge,
  }) satisfies ResponseCookie;

export type Session = {
  id: string;
  user: Pick<User, 'name' | 'email' | 'id'>;
};

interface AuthenticationImpl {
  hashPassword: (password: string) => Promise<string>;
  createSession: (user: Session['user']) => void;
  getSession: () => Promise<Session | undefined>;
  deleteSession: () => void;
  logout: () => void;
}

export class Authentication implements AuthenticationImpl {
  public async hashPassword(password: string) {
    return await Bun.password.hash(password);
  }

  public async verifyPassword(hashedPassword: string, password: string) {
    return await Bun.password.verify(password, hashedPassword);
  }

  public async createSession(user: Session['user']) {
    console.log('[CREATE_SESSION]');
    console.log('[USER] - ', user);

    const session = {
      id: crypto.randomUUID(),
      user,
    };

    (await cookies()).set(String(SESSION_KEY), JSON.stringify(session), cookieOpts(session));
  }

  public getSession = cache(async () => {
    const cookieStore = await cookies();
    const sessionCookie = cookieStore.get(SESSION_KEY);

    // Jika cookie tidak ada, langsung return undefined (jangan di-parse)
    if (!sessionCookie || !sessionCookie.value) {
      return undefined;
    }

    try {
      return JSON.parse(sessionCookie.value) as Session;
    } catch (error) {
      // Menangani kasus jika isi cookie korup/bukan JSON valid
      console.error('Failed to parse session cookie:', error);
      return undefined;
    }
  });

  public async deleteSession() {
    (await cookies()).delete({ name: SESSION_KEY, path: '/' });
  }

  public async logout() {
    this.deleteSession();
  }
}

export const auth = new Authentication();
