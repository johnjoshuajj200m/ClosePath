'use server';

import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';

export async function submitTask(day: number, content: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect('/login');
  }

  // Validate content
  if (!content || content.trim().length === 0) {
    return {
      error: 'Submission content cannot be empty',
    };
  }

  // Validate day
  if (day < 1 || day > 30) {
    return {
      error: 'Invalid task day',
    };
  }

  // Upsert submission
  const { error } = await supabase.from('submissions').upsert(
    {
      user_id: user.id,
      task_day: day,
      content: content.trim(),
      ai_feedback: null,
      score: null,
    },
    {
      onConflict: 'user_id,task_day',
    }
  );

  if (error) {
    console.error('Error saving submission:', error);
    return {
      error: 'Failed to save submission. Please try again.',
    };
  }

  revalidatePath('/app');
  revalidatePath(`/task/${day}`);

  // Redirect on success (this throws, which is expected)
  redirect(`/app?success=true`);
}

