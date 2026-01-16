'use client';

import { SignInFn } from '@/app/actions/auth.action';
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

function SignInPage() {
  const [state, action, isPending] = useActionState(SignInFn, null);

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
          <FieldLegend>Sign In</FieldLegend>
          <FieldDescription>Welcome back to our site.</FieldDescription>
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
              <FieldLabel htmlFor="password">Password</FieldLabel>
              <Input name="password" id="password" placeholder="************" />
              <FieldDescription className="text-red-500">
                {state && typeof state.error === 'object' && <>{state.error['password'][0]}</>}
              </FieldDescription>
            </Field>
            <Button disabled={isPending} type="submit">
              Sign in
            </Button>

            <br />

            <div className="text-sm">
              Already have an account? {'  '}{' '}
              <Link href="/auth/sign-up" className="underline">
                Create account
              </Link>
            </div>
          </FieldGroup>
        </FieldSet>
      </form>
    </main>
  );
}

export default SignInPage;
