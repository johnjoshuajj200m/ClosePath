'use client';

import { Button } from '@/components/ui/Button';
import { submitTask } from '@/app/actions/submissions';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

interface TaskFormProps {
  day: number;
  existingSubmission?: {
    content: string;
    created_at: string;
  } | null;
}

export function TaskForm({ day, existingSubmission }: TaskFormProps) {
  const [content, setContent] = useState(existingSubmission?.content || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const result = await submitTask(day, content);
      
      // If we get a result object, it means there was an error (no redirect happened)
      if (result && 'error' in result) {
        setError(result.error);
        setLoading(false);
      }
      // Otherwise, redirect happened (which throws)
    } catch (err: any) {
      // Next.js redirect throws a special error, which we can ignore
      // The redirect will happen automatically
      if (err?.digest && err.digest.startsWith('NEXT_REDIRECT')) {
        // Redirect is happening, do nothing
        return;
      }
      // For other errors, show them
      setError(err?.message || 'An unexpected error occurred');
      setLoading(false);
    }
  };

  if (existingSubmission && !content) {
    // Show read-only mode if submission exists but we haven't loaded it yet
    return (
      <div className="space-y-4">
        <div 
          className="p-4 rounded-lg backdrop-blur-[14px]"
          style={{
            background: 'var(--glass-bg)',
            border: '1px solid var(--glass-border)',
            boxShadow: 'var(--glass-shadow)',
          }}
        >
          <p className="text-sm text-muted mb-2">
            Submitted on {new Date(existingSubmission.created_at).toLocaleDateString()}
          </p>
          <p className="text-text whitespace-pre-line">{existingSubmission.content}</p>
        </div>
        <Button
          onClick={() => setContent(existingSubmission.content)}
          variant="secondary"
          className="w-full"
        >
          Edit Submission
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="p-3 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-sm">
          {error}
        </div>
      )}

      {existingSubmission && (
        <div className="p-3 bg-accent/10 border border-accent/50 rounded-lg text-accent text-sm">
          You already submitted this task on {new Date(existingSubmission.created_at).toLocaleDateString()}. 
          You can update your submission below.
        </div>
      )}

      <div>
        <label className="block text-sm font-medium text-text mb-2">
          Write your response below:
        </label>
        <textarea
          className="w-full px-4 py-2 rounded-lg text-text placeholder-muted backdrop-blur-[12px] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent min-h-[200px] resize-y"
          style={{
            background: 'rgba(17,24,39,0.35)',
            border: '1px solid rgba(229,231,235,0.12)',
          }}
          onFocus={(e) => {
            e.target.style.borderColor = 'var(--accent)';
            e.target.style.boxShadow = '0 0 0 2px var(--accent-soft)';
          }}
          onBlur={(e) => {
            e.target.style.borderColor = 'rgba(229,231,235,0.12)';
            e.target.style.boxShadow = 'none';
          }}
          placeholder="Type your submission here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
          disabled={loading}
        />
      </div>
      <Button type="submit" className="w-full" disabled={loading || !content.trim()}>
        {loading ? 'Submitting...' : existingSubmission ? 'Update Submission' : 'Submit for Feedback'}
      </Button>
    </form>
  );
}

