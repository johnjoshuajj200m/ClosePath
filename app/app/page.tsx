import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import Link from 'next/link';
import { getUserOrRedirect, getProfileOrCreate, getTodayDayNumber, getProgressStats } from '@/lib/app/helpers';
import { createClient } from '@/lib/supabase/server';
import { SuccessBanner } from '@/components/SuccessBanner';

export default async function AppDashboard() {
  const { user, supabase } = await getUserOrRedirect();
  const profile = await getProfileOrCreate(supabase, user.id);
  const dayNumber = getTodayDayNumber(profile.start_date);
  const progress = await getProgressStats(supabase, user.id);

  // Fetch today's task
  const { data: todayTask, error: taskError } = await supabase
    .from('tasks')
    .select('day, title, instructions')
    .eq('day', dayNumber)
    .single();

  const isCompleted = dayNumber > 30;

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SuccessBanner />
        <h1 className="text-3xl font-bold mb-2 text-text">
          Welcome, {user.email?.split('@')[0]}
        </h1>
        <p className="text-muted mb-8">{user.email}</p>

        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Card>
            <h3 className="text-sm font-medium text-muted mb-1">Progress</h3>
            <p className="text-2xl font-bold text-text">
              {progress.completedDays} / 30 days
            </p>
          </Card>
          <Card>
            <h3 className="text-sm font-medium text-muted mb-1">Current Streak</h3>
            <p className="text-2xl font-bold text-text">{progress.streak} days</p>
          </Card>
          <Card>
            <h3 className="text-sm font-medium text-muted mb-1">Today's Task</h3>
            <p className="text-2xl font-bold text-accent">
              {isCompleted ? 'Complete!' : `Day ${dayNumber}`}
            </p>
          </Card>
        </div>

        {isCompleted ? (
          <Card className="mb-8">
            <h2 className="text-xl font-semibold mb-2 text-text">🎉 Program Completed!</h2>
            <p className="text-muted mb-4">
              Congratulations! You've completed all 30 days of the ClosePath program.
            </p>
            <p className="text-muted">
              Keep practicing and refining your sales skills. You can review your past submissions in your dashboard.
            </p>
          </Card>
        ) : todayTask ? (
          <Card className="mb-8">
            <h2 className="text-xl font-semibold mb-2 text-text">Today's Task</h2>
            <h3 className="text-lg font-medium mb-4 text-accent">{todayTask.title}</h3>
            <p className="text-muted mb-6 line-clamp-3">
              {todayTask.instructions.substring(0, 200)}
              {todayTask.instructions.length > 200 ? '...' : ''}
            </p>
            <Link href={`/task/${dayNumber}`}>
              <Button>Start Task</Button>
            </Link>
          </Card>
        ) : (
          <Card className="mb-8">
            <h2 className="text-xl font-semibold mb-2 text-text">Today's Task</h2>
            <p className="text-muted mb-4">
              {taskError ? 'Error loading task. Please try again later.' : 'Task not found.'}
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
