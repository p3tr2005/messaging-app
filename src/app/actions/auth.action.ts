'use server';

import { auth } from '@/auth';
import { db } from '@/database';
import { User } from '@/database/models/user.model';
import { DEFAULT_AUTH_REDIRECT } from '@/utils/constants';
import { SignInSchema, SignUpSchema } from '@/utils/validator/auth.validator';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { flatten, safeParse } from 'valibot';

export async function SignUpFn(_: unknown, formData: FormData) {
  const payload = Object.fromEntries(formData);

  const { output: values, success, issues } = safeParse(SignUpSchema, payload);

  if (!success)
    return {
      error: flatten(issues).nested,
    };

  // 1. check if user exists
  const user = db.connection
    .query('SELECT * FROM users WHERE email = $email')
    .as(User)
    .get({ email: values.email });

  if (user)
    return {
      error: 'Invalid credentials!',
    };

  // 2. hash password
  const hashedPassword = await auth.hashPassword(values.password);

  // 3. create user
  db.connection
    .query('INSERT INTO users (name, email, password) VALUES ($name, $email, $password)')
    .run({
      ...values,
      password: hashedPassword,
    });

  // 4. redirecting
  redirect('/auth/sign-in');
}

export async function SignInFn(_: unknown, formData: FormData) {
  const payload = Object.fromEntries(formData);

  const { output: values, success, issues } = safeParse(SignInSchema, payload);

  if (!success)
    return {
      error: flatten(issues).nested,
    };

  // 1. check if user exists
  const user = db.connection
    .query('SELECT * FROM users WHERE name = $name')
    .as(User)
    .get({ name: values.name });

  if (!user)
    return {
      error: 'Invalid credentials!',
    };

  // 2. verify password
  const isPasswordMatch = await auth.verifyPassword(user.password, values.password);

  if (!isPasswordMatch)
    return {
      error: 'Invalid name or password.',
    };

  // 3. create session
  await auth.createSession(user.toDto());

  // 4. redirect
  redirect('/');
}

export async function SignOutFn() {
  // 1. Hapus session dulu
  await auth.deleteSession();

  // 2. Beri tahu Next.js bahwa data sudah berubah
  revalidatePath('/');

  // 3. Redirect terakhir (ini akan menghentikan eksekusi fungsi)
  redirect(DEFAULT_AUTH_REDIRECT);
}
