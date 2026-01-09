import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <Card className="max-w-md w-full text-center">
        <h1 className="text-2xl font-bold mb-4 text-text">Task Not Found</h1>
        <p className="text-muted mb-6">
          The task you're looking for doesn't exist or is out of range.
        </p>
        <Link href="/app">
          <Button>Back to Dashboard</Button>
        </Link>
      </Card>
    </div>
  );
}

