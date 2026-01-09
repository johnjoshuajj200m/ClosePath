# ClosePath Setup Guide

## Supabase Setup

### 1. Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign up/login
2. Click "New Project"
3. Fill in:
   - Project name: `closepath` (or your choice)
   - Database password: (save this securely)
   - Region: Choose closest to you
4. Wait for project to be created (~2 minutes)

### 2. Get Your Supabase Credentials

1. In your Supabase project dashboard, go to **Settings** → **API**
2. Copy the following:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon/public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - **service_role key** → `SUPABASE_SERVICE_ROLE_KEY` (keep this secret!)

### 3. Set Up Database Schema

1. In Supabase dashboard, go to **SQL Editor**
2. Open the file `supabase/migrations/001_init.sql` from this project
3. Copy and paste the entire SQL into the SQL Editor
4. Click **Run** to execute the migration
5. Verify tables were created: Go to **Table Editor** and you should see:
   - `tasks`
   - `profiles`
   - `submissions`

### 4. Configure Environment Variables

Create a `.env.local` file in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
```

**Important:** 
- Never commit `.env.local` to git (it's already in `.gitignore`)
- The service role key has admin access - keep it secret!

### 5. Seed Initial Tasks

After setting up the database and environment variables:

```bash
npm install
npm run seed:tasks
```

This will insert Day 1-7 tasks into your database.

### 6. Configure Email Auth (Optional but Recommended)

In Supabase dashboard:
1. Go to **Authentication** → **Providers**
2. Enable **Email** provider
3. Configure email templates if needed (defaults work fine for MVP)

### 7. Test Authentication

1. Start the dev server: `npm run dev`
2. Navigate to `/login`
3. Try creating an account
4. Check your email for verification (if email confirmation is enabled)
5. Try logging in

## Troubleshooting

### "Invalid API key" error
- Double-check your `.env.local` file has the correct keys
- Make sure there are no extra spaces or quotes
- Restart your dev server after changing env vars

### "relation does not exist" error
- Make sure you ran the SQL migration in Supabase SQL Editor
- Check that tables exist in **Table Editor**

### Magic link not working
- Check **Authentication** → **URL Configuration** in Supabase
- Make sure your site URL is set correctly
- For local dev, add `http://localhost:3000` to allowed redirect URLs

