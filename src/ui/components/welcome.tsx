import { auth } from '@/auth';
import { Card, CardContent } from '@/ui/components/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/ui/components/avatar';

async function Welcome() {
  const session = await auth.getSession();

  if (!session || !session.user) return;

  // Ambil inisial nama untuk fallback avatar (misal: "John Doe" -> "JD")
  const initials =
    session?.user?.name
      ?.split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase() || '??';

  console.log('[SESSION] : ', session);

  return (
    <Card className="border-border/50 overflow-hidden border border-none bg-gradient-to-br from-slate-50 to-slate-100 shadow-sm dark:from-zinc-900 dark:to-zinc-950">
      <CardContent className="p-6">
        <div className="flex items-center gap-4">
          {/* Avatar ala Vercel */}
          <Avatar className="border-background h-12 w-12 border-2 shadow-sm">
            <AvatarImage src={undefined} alt={session?.user?.name} />
            <AvatarFallback className="bg-primary text-primary-foreground text-xs font-medium">
              {initials}
            </AvatarFallback>
          </Avatar>

          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <h2 className="text-xl font-semibold tracking-tight">
                Welcome back, {session?.user?.name || 'Guest'}!
              </h2>
            </div>
            <p className="text-muted-foreground mt-1 text-sm leading-none">
              {session?.user?.email || 'Sign in to manage your account'}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default Welcome;
