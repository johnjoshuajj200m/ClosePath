import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export async function getUserOrRedirect() {
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) {
    redirect('/login');
  }

  return { user, supabase };
}

export async function getProfileOrCreate(supabase: any, userId: string) {
  // Try to get existing profile
  const { data: profile, error: fetchError } = await supabase
    .from('profiles')
    .select('*')
    .eq('user_id', userId)
    .single();

  if (profile) {
    return profile;
  }

  // Profile doesn't exist, create it
  const { data: newProfile, error: createError } = await supabase
    .from('profiles')
    .insert({
      user_id: userId,
      start_date: new Date().toISOString().split('T')[0], // current_date
      plan: 'free',
    })
    .select()
    .single();

  if (createError) {
    throw new Error(`Failed to create profile: ${createError.message}`);
  }

  return newProfile;
}

export function getTodayDayNumber(startDate: string): number {
  const start = new Date(startDate);
  const today = new Date();
  
  // Reset time to midnight for accurate day calculation
  start.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);
  
  const diffTime = today.getTime() - start.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  const dayNumber = diffDays + 1;
  
  // Clamp between 1 and 30
  return Math.max(1, Math.min(30, dayNumber));
}

export async function getProgressStats(supabase: any, userId: string) {
  // Get all submissions
  const { data: submissions, error } = await supabase
    .from('submissions')
    .select('task_day, created_at')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching submissions:', error);
    return {
      completedDays: 0,
      streak: 0,
      lastCompletedDay: null as number | null,
    };
  }

  const completedDays = submissions?.length || 0;

  // Calculate streak: consecutive calendar days where a submission was made
  // Streak counts backwards from today
  let streak = 0;
  if (submissions && submissions.length > 0) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Get unique submission dates (by calendar day)
    const submissionDates = new Set(
      submissions.map((s) => {
        const date = new Date(s.created_at);
        date.setHours(0, 0, 0, 0);
        return date.getTime();
      })
    );

    // Count backwards from today
    let checkDate = new Date(today);
    while (submissionDates.has(checkDate.getTime())) {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    }
  }

  const lastCompletedDay =
    submissions && submissions.length > 0
      ? Math.max(...submissions.map((s) => s.task_day))
      : null;

  return {
    completedDays,
    streak,
    lastCompletedDay,
  };
}

