import { createClient } from '@/lib/supabase/server';
import { Card } from '@/components/ui/Card';
import { redirect } from 'next/navigation';

export default async function DebugSessionPage() {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  // Protect this route - redirect if not authenticated
  if (!user) {
    redirect('/login?redirect=/debug/session');
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <Card className="max-w-md w-full">
        <h1 className="text-2xl font-bold mb-4 text-text">Session Debug</h1>
        <div className="space-y-2 font-mono text-sm">
          <div>
            <span className="text-muted">User ID:</span>{' '}
            <span className="text-text">{user.id}</span>
          </div>
          <div>
            <span className="text-muted">Email:</span>{' '}
            <span className="text-text">{user.email || 'N/A'}</span>
          </div>
          <div>
            <span className="text-muted">Email Verified:</span>{' '}
            <span className="text-text">{user.email_confirmed_at ? 'Yes' : 'No'}</span>
          </div>
          <div>
            <span className="text-muted">Created At:</span>{' '}
            <span className="text-text">
              {user.created_at ? new Date(user.created_at).toISOString() : 'N/A'}
            </span>
          </div>
          {error && (
            <div className="mt-4 p-2 bg-red-500/10 border border-red-500/50 rounded text-red-400">
              Error: {error.message}
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}

