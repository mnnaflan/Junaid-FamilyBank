# Family Fund Passbook

A shared website for tracking monthly family contributions and expenses.
Anyone can view the passbook (no login needed). Only the admin can add or
edit entries.

## 1. Create your Supabase project

1. Go to [supabase.com](https://supabase.com) → New project.
2. Once it's ready, open **SQL Editor** → New query, paste the contents of
   `supabase/schema.sql`, and click **Run**. This creates all the tables and
   security rules.
3. Go to **Project Settings → API** and copy your **Project URL** and
   **anon public key**.

## 2. Create your admin login

1. In Supabase, go to **Authentication → Users → Add user**.
2. Enter your email and a password. This is what you'll use to sign in at
   `/admin` on the website.
3. (Optional) Turn off "Enable email confirmations" in
   **Authentication → Providers → Email** so you can log in immediately.

## 3. Connect the website to your project

1. Copy `.env.example` to `.env`.
2. Paste in your Project URL and anon key from step 1.

```
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

## 4. Run it locally

```bash
npm install
npm run dev
```

Open the printed localhost link — that's the family view. Add `/admin` to
the URL to sign in as admin (e.g. `http://localhost:5173/#/admin`).

## 5. Add your family members

Sign in at `/admin` → **Members** tab → add each family member by name.
Then use the **Contributions** and **Expenses** tabs to start logging money.

## 6. Deploy it so the family can see it

Easiest free option: [Vercel](https://vercel.com) or [Netlify](https://netlify.com).

- Push this folder to a GitHub repo.
- Import it in Vercel/Netlify.
- Add the same two environment variables (`VITE_SUPABASE_URL`,
  `VITE_SUPABASE_ANON_KEY`) in the site's settings.
- Deploy. Share the link with your family — they don't need an account to
  view it.

## How it works

- **Family view (`/`)**: read-only passbook — balance, monthly chart,
  contributions, expenses, goal progress. Updates live when the admin adds
  something (via Supabase Realtime).
- **Admin (`/admin`)**: sign in with the email/password you created in
  Supabase Auth. From here you can add members, log contributions and
  expenses, set a savings goal, and delete mistaken entries.
- Security is enforced by **Supabase Row Level Security**: anyone can read
  the data, but only a signed-in admin can write to it (see
  `supabase/schema.sql`).

## Extending it later

Ideas from the original feature list that aren't built yet, in case you want
to add them:
- Receipt/photo uploads (Supabase Storage bucket)
- WhatsApp/email reminders for unpaid members
- Multiple admins with different permission levels
- Per-member contribution history / "fair share" view
- Expense approval voting for large amounts
