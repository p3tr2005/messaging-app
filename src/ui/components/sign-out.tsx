'use client';

import { useActionState } from 'react';
import { Button } from './button';
import { SignOutFn } from '@/app/actions/auth.action';

function SignOut() {
  const [_, action, isPending] = useActionState(SignOutFn, null);

  return (
    <form action={action}>
      <Button disabled={isPending} className="tracking-tight">
        Sign out
      </Button>
    </form>
  );
}

export default SignOut;
