# Supabase Auth Configuration Guide

## Supabase Dashboard Settings

### 1. Authentication → URL Configuration

1. Go to your Supabase project dashboard
2. Navigate to **Authentication** → **URL Configuration**

#### Site URL
Set to your local development URL:
```
http://localhost:3000
```

For production, set to your production domain:
```
https://yourdomain.com
```

#### Redirect URLs
Add the following redirect URLs (one per line):

**For Local Development:**
```
http://localhost:3000/auth/callback
http://localhost:3000/**
```

**For Vercel Preview Deployments (if using):**
```
https://*.vercel.app/auth/callback
https://*.vercel.app/**
```

**For Production:**
```
https://yourdomain.com/auth/callback
https://yourdomain.com/**
```

**Important Notes:**
- The `**` wildcard allows redirects to any path on your domain
- The `/auth/callback` specific URL is required for email verification links
- Make sure to click "Save" after adding URLs

### 2. Authentication → Providers → Email

1. Go to **Authentication** → **Providers** → **Email**
2. **Enable email confirmations** (recommended for production):
   - When ON: Users must verify email before signing in
   - When OFF: Users are logged in immediately after signup
3. Configure email templates if needed (defaults work fine for MVP)

### 3. Email Templates (Optional)

If you want to customize the verification email:
1. Go to **Authentication** → **Email Templates**
2. Edit the "Confirm signup" template
3. The `{{ .ConfirmationURL }}` variable will be replaced with your callback URL

## How It Works

1. **User signs up** → Supabase sends verification email
2. **User clicks email link** → Redirects to `/auth/callback?code=...&next=/app`
3. **Callback route** → Exchanges code for session, sets cookies
4. **User redirected** → To `/app` (or `next` param) with active session
5. **Middleware** → Validates session and allows access to protected routes

## Testing Checklist

After configuring Supabase settings:

- [ ] Site URL is set correctly
- [ ] Redirect URLs include `/auth/callback` and `/**`
- [ ] Email confirmations setting matches your preference
- [ ] Test signup flow with email confirmation ON
- [ ] Test signup flow with email confirmation OFF
- [ ] Test magic link flow
- [ ] Verify cookies are set after email verification
- [ ] Verify middleware allows access after verification

