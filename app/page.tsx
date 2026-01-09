import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="text-center mb-20">
          <div className="relative inline-block mb-8">
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4 text-text leading-tight">
              Master Tech Sales with
              <br />
              <span 
                className="relative inline-block"
                style={{
                  background: 'radial-gradient(circle at 50% 50%, var(--accent-soft) 0%, transparent 70%)',
                  padding: '0 0.5rem',
                }}
              >
                <span className="relative z-10 text-accent">AI-Powered Mentorship</span>
              </span>
            </h1>
          </div>
          <p className="text-xl md:text-2xl text-muted mb-10 max-w-3xl mx-auto leading-relaxed">
            ClosePath helps you improve your sales skills with personalized AI feedback
            on your daily practice submissions.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/login">
              <Button size="lg" variant="primary">
                Get Started
              </Button>
            </Link>
            <Link href="/login">
              <Button size="lg" variant="ghost">
                Learn More
              </Button>
            </Link>
          </div>
        </div>

        {/* Proof Strip */}
        <div className="flex flex-wrap justify-center gap-6 md:gap-12 mb-24 text-sm text-muted">
          <div className="flex items-center gap-2">
            <span className="text-accent">✓</span>
            <span>Daily Tasks</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-accent">✓</span>
            <span>AI Feedback</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-accent">✓</span>
            <span>Progress Tracking</span>
          </div>
        </div>

        {/* How It Works Section */}
        <div className="mb-20">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-text">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            <Card>
              <div className="mb-4">
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center text-2xl font-bold text-accent mb-4"
                  style={{
                    background: 'var(--accent-soft)',
                  }}
                >
                  1
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-text">Daily Practice</h3>
              <p className="text-muted leading-relaxed">
                Complete daily tasks designed to improve your sales communication skills.
                Each task focuses on a specific aspect of tech sales.
              </p>
            </Card>
            <Card>
              <div className="mb-4">
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center text-2xl font-bold text-accent mb-4"
                  style={{
                    background: 'var(--accent-soft)',
                  }}
                >
                  2
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-text">AI Feedback</h3>
              <p className="text-muted leading-relaxed">
                Get instant, actionable feedback from our AI sales coach on every submission.
                Receive detailed analysis and improvement suggestions.
              </p>
            </Card>
            <Card>
              <div className="mb-4">
                <div 
                  className="w-12 h-12 rounded-lg flex items-center justify-center text-2xl font-bold text-accent mb-4"
                  style={{
                    background: 'var(--accent-soft)',
                  }}
                >
                  3
                </div>
              </div>
              <h3 className="text-xl font-semibold mb-3 text-text">Track Progress</h3>
              <p className="text-muted leading-relaxed">
                Monitor your improvement with scores, streaks, and detailed analytics.
                See your growth over time and stay motivated.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
