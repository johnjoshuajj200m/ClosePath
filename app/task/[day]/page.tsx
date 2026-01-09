import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { getUserOrRedirect } from '@/lib/app/helpers';
import { submitTask } from '@/app/actions/submissions';
import { TaskForm } from '@/components/TaskForm';
import { notFound } from 'next/navigation';

interface TaskPageProps {
  params: {
    day: string;
  };
}

export default async function TaskPage({ params }: TaskPageProps) {
  const day = parseInt(params.day);

  if (isNaN(day) || day < 1 || day > 30) {
    notFound();
  }

  const { user, supabase } = await getUserOrRedirect();

  // Fetch task
  const { data: task, error: taskError } = await supabase
    .from('tasks')
    .select('day, title, instructions')
    .eq('day', day)
    .single();

  if (taskError || !task) {
    notFound();
  }

  // Fetch existing submission
  const { data: submission } = await supabase
    .from('submissions')
    .select('content, created_at')
    .eq('user_id', user.id)
    .eq('task_day', day)
    .single();

  return (
    <div className="min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <span className="text-sm text-muted">Day {task.day}</span>
          <h1 className="text-3xl font-bold mt-2 text-text">{task.title}</h1>
        </div>

        <Card className="mb-6">
          <h2 className="text-lg font-semibold mb-4 text-text">Instructions</h2>
          <p className="text-muted whitespace-pre-line leading-relaxed">{task.instructions}</p>
        </Card>

        <Card>
          <h2 className="text-lg font-semibold mb-4 text-text">Your Submission</h2>
          <TaskForm day={day} existingSubmission={submission} />
        </Card>
      </div>
    </div>
  );
}
