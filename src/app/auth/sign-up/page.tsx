'use client';

import { SignUpFn } from '@/app/actions/auth.action';
import { Button } from '@/ui/components/button';
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from '@/ui/components/field';
import { Input } from '@/ui/components/input';
import Link from 'next/link';
import { useActionState, useEffect } from 'react';
import { toast } from 'sonner';

function SignUpPage() {
  const [state, action, isPending] = useActionState(SignUpFn, null);

  useEffect(() => {
    if (state && typeof state.error === 'string') {
      toast.error(state.error);

      return;
    }
  }, [state]);

  return (
    <main className="h-screen w-screen p-6">
      <form action={action}>
        <FieldSet>
          <FieldLegend>Create Account</FieldLegend>
          <FieldDescription>Welcome to our site, please create your account.</FieldDescription>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="name">Name</FieldLabel>
              <Input name="name" id="name" placeholder="Max wong" />
              <FieldDescription>Choose a unique username for your account.</FieldDescription>
              <FieldDescription className="text-red-500">
                {state && typeof state.error === 'object' && <>{state.error['name'][0]}</>}
              </FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="email">Email</FieldLabel>
              <Input name="email" id="email" placeholder="max@example.com" />
              <FieldDescription>Choose a unique username for your account.</FieldDescription>
              <FieldDescription className="text-red-500">
                {state && typeof state.error === 'object' && <>{state.error['email'][0]}</>}
              </FieldDescription>
            </Field>
            <Field>
              <FieldLabel htmlFor="password">Password</FieldLabel>
              <Input name="password" id="password" placeholder="************" />
              <FieldDescription className="text-red-500">
                {state && typeof state.error === 'object' && <>{state.error['password'][0]}</>}
              </FieldDescription>
            </Field>
            <Button disabled={isPending} type="submit">
              Create Account
            </Button>

            <br />

            <div className="text-sm">
              Don&apos;t have an account? {'  '}{' '}
              <Link href="/auth/sign-in" className="underline">
                Sign in
              </Link>
            </div>
          </FieldGroup>
        </FieldSet>
      </form>
    </main>
  );
}

export default SignUpPage;
