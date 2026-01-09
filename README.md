# ClosePath - AI Mentor for Tech Sales

MVP SaaS web app built with Next.js (App Router), TypeScript, Tailwind CSS, Supabase, Stripe, and OpenAI.

## STEP 1: Project Setup ✅

### Files Created/Edited:

**Configuration:**
- `package.json` - Dependencies and scripts
- `tsconfig.json` - TypeScript configuration
- `tailwind.config.ts` - Tailwind with custom color variables
- `postcss.config.js` - PostCSS configuration
- `next.config.js` - Next.js configuration
- `.gitignore` - Git ignore rules

**Styling:**
- `app/globals.css` - Global styles with custom color palette

**UI Components:**
- `components/ui/Button.tsx` - Button component (primary, secondary, ghost variants)
- `components/ui/Card.tsx` - Card component
- `components/ui/Input.tsx` - Input component with label and error support
- `lib/utils.ts` - Utility function for className merging

**Layout & Navigation:**
- `app/layout.tsx` - Root layout with Nav component
- `components/Nav.tsx` - Top navigation bar (logo + links)

**Routes:**
- `app/page.tsx` - Landing page (/)
- `app/login/page.tsx` - Login page (/login)
- `app/app/page.tsx` - Dashboard page (/app)
- `app/task/[day]/page.tsx` - Task page (/task/[day])

### Commands to Run:

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

### Environment Variables:

None required for STEP 1.

### What to Test in Browser:

1. Navigate to `http://localhost:3000` - Should see landing page
2. Click "Get Started" or "Login" - Should navigate to `/login`
3. Click "ClosePath" logo - Should navigate back to `/` (not logged in yet)
4. Manually navigate to `/app` - Should see dashboard (will be protected in STEP 2)
5. Navigate to `/task/1` - Should see task submission form
6. Check that all UI components render correctly with the custom color scheme:
   - Dark background (#0B0F14)
   - Surface cards (#111827)
   - Accent green (#B6F700)
   - Proper text colors and borders

### Design System:

- Background: `#0B0F14`
- Surface cards: `#111827`
- Text: `#E5E7EB`
- Muted: `#9CA3AF`
- Accent: `#B6F700`
- Accent hover: `#A2E600`
- Borders: `#1F2937`

All colors are defined as CSS variables in `globals.css` and used via Tailwind config.

---

## STEP 2: Supabase Auth + Database + Protected Routes ✅

### Files Created/Edited:

**Supabase Setup:**
- `lib/supabase/client.ts` - Browser client for Supabase
- `lib/supabase/server.ts` - Server client with cookie handling
- `lib/supabase/admin.ts` - Admin client for seeding (uses service role key)
- `middleware.ts` - Route protection for /app and /task/* routes

**Auth & Pages:**
- `app/login/page.tsx` - Updated with email/password, signup, and magic link auth
- `components/Nav.tsx` - Updated to show real auth state and logout button
- `app/app/page.tsx` - Updated to fetch and display logged-in user

**Database:**
- `supabase/migrations/001_init.sql` - Database schema with tasks, profiles, submissions tables + RLS policies
- `scripts/seed-tasks.ts` - Seed script for Day 1-7 tasks

**Documentation:**
- `SETUP.md` - Detailed Supabase setup instructions
- `package.json` - Added @supabase/supabase-js, @supabase/ssr, and tsx

### Environment Variables Required:

Create `.env.local` in the project root:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key-here
```

**How to get these:**
1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Go to Settings → API
3. Copy Project URL → `NEXT_PUBLIC_SUPABASE_URL`
4. Copy anon/public key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
5. Copy service_role key → `SUPABASE_SERVICE_ROLE_KEY` (keep secret!)

### SQL Migration:

**Location:** `supabase/migrations/001_init.sql`

**How to apply:**
1. Open Supabase dashboard → SQL Editor
2. Copy the entire contents of `supabase/migrations/001_init.sql`
3. Paste into SQL Editor
4. Click "Run"
5. Verify tables exist in Table Editor: `tasks`, `profiles`, `submissions`

**What it creates:**
- `tasks` table (day, title, instructions)
- `profiles` table (user_id, start_date, plan)
- `submissions` table (user_id, task_day, content, ai_feedback, score)
- RLS policies for secure access

### Commands to Run:

```bash
# Install dependencies (includes Supabase packages)
npm install

# Seed Day 1-7 tasks (after setting up Supabase and env vars)
npm run seed:tasks

# Start development server
npm run dev
```

### What to Test in Browser:

1. **Protected Routes:**
   - Try accessing `/app` or `/task/1` while logged out
   - Should redirect to `/login?redirect=/app` (or `/task/1`)

2. **Login Page:**
   - Navigate to `/login`
   - Test "Sign In" tab: Enter email/password, should redirect to `/app`
   - Test "Create Account" tab: Create new account, check email for verification
   - Test "Magic Link" tab: Enter email, check email for magic link

3. **Navigation:**
   - When logged out: Nav shows "Login" link
   - When logged in: Nav shows "Dashboard" and "Logout" button
   - Clicking "ClosePath" logo: Goes to `/app` if logged in, `/` if logged out
   - Clicking "Logout": Signs out and redirects to `/`

4. **Dashboard:**
   - After login, `/app` should show:
     - "Welcome, {username}" (email prefix)
     - User's email address
     - Placeholder progress cards
     - Today's task card

5. **Auth State:**
   - Refresh page while logged in → Should stay logged in
   - Open new tab → Should be logged in there too (cookie-based)
   - Logout in one tab → Should reflect in other tabs

### Database Verification:

1. In Supabase dashboard → Table Editor:
   - Check `tasks` table has 7 rows (Day 1-7)
   - Check `profiles` table (should have a row after creating account)
   - Check `submissions` table (empty until STEP 3)

2. In Supabase dashboard → Authentication:
   - Should see your test user(s)
   - Verify email confirmation settings

---

## STEP 3: Core App Logic ✅

### Files Created/Edited:

**Server Helpers:**
- `lib/app/helpers.ts` - Server-side helper functions:
  - `getUserOrRedirect()` - Gets authenticated user or redirects to login
  - `getProfileOrCreate()` - Gets user profile or creates one with start_date
  - `getTodayDayNumber()` - Calculates current day number (1-30) based on start_date
  - `getProgressStats()` - Calculates completed days, streak, and last completed day

**Server Actions:**
- `app/actions/submissions.ts` - Server action for submitting/updating task submissions

**Pages:**
- `app/app/page.tsx` - Updated to show real progress, streak, and today's task from database
- `app/task/[day]/page.tsx` - Updated to load real task from database and handle submissions
- `app/task/[day]/not-found.tsx` - 404 page for invalid task days

**Components:**
- `components/TaskForm.tsx` - Client component for task submission form with edit capability
- `components/SuccessBanner.tsx` - Success message banner shown after submission

### Key Features Implemented:

1. **Day Number Calculation:**
   - Automatically creates profile with `start_date = current_date` on first login
   - Calculates day number: `(today - start_date + 1)` clamped to 1-30
   - Day number determines which task to show

2. **Dashboard (`/app`):**
   - Shows welcome message with user email
   - Progress card: completed days / 30
   - Streak card: consecutive days with submissions
   - Today's Task card with preview and "Start Task" button
   - "Program completed" state when dayNumber > 30

3. **Task Page (`/task/[day]`):**
   - Loads task from database by day number
   - Shows full task instructions
   - Submission form (textarea)
   - If submission exists: shows read-only view with "Edit Submission" option
   - On submit: upserts to database, redirects to /app with success message

4. **Progress Tracking:**
   - Completed days: count of unique submissions
   - Streak: consecutive calendar days with submissions (counts backwards from today)
   - Last completed day: highest task_day with a submission

5. **UX Features:**
   - Loading states on form submission
   - Error messages for validation failures
   - Success banner after submission
   - Empty states for missing data
   - 404 page for invalid task days
   - Edit capability for existing submissions

### What to Test in Browser:

1. **New User Flow:**
   - Sign up a new account
   - Visit `/app` → Should see Day 1 task
   - Check Supabase Table Editor → `profiles` table should have new row with `start_date = today`

2. **Day Number Calculation:**
   - New user: Day 1 should be shown
   - In Supabase, manually change `profiles.start_date` to 5 days ago
   - Refresh `/app` → Should show Day 6 task
   - Change `start_date` to 35 days ago → Should show "Program completed" (dayNumber clamped to 30)

3. **Task Submission:**
   - Go to `/task/1`
   - Submit a task → Should redirect to `/app` with success banner
   - Progress card should update to "1 / 30 days"
   - Streak should update to "1 days"
   - Go back to `/task/1` → Should show existing submission with "Edit Submission" button
   - Edit and resubmit → Should update the submission

4. **Progress & Streak:**
   - Complete Day 1 → Progress: 1/30, Streak: 1
   - Complete Day 2 (next day) → Progress: 2/30, Streak: 2
   - Skip a day, then complete Day 4 → Streak resets to 1 (not consecutive)
   - Complete Day 5 the next day → Streak: 2

5. **Edge Cases:**
   - Try accessing `/task/0` or `/task/31` → Should show 404 page
   - Try submitting empty content → Should show error message
   - Try accessing `/task/99` → Should show 404 page

6. **Database Verification:**
   - After submission, check `submissions` table in Supabase
   - Should see row with `user_id`, `task_day`, `content`, `ai_feedback = null`, `score = null`
   - Updating submission should update the same row (not create duplicate)

### Database Notes:

- Submissions use `upsert` with unique constraint on `(user_id, task_day)`
- One submission per user per task day
- `ai_feedback` and `score` are set to `null` for now (will be populated in STEP 4)
- Profile is auto-created on first access to `/app`

---

**Next Step:** Wait for confirmation before proceeding to STEP 4 (OpenAI feedback).

