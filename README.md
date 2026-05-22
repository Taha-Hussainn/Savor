### 1. Replace `RecipeService` methods in `data.js`

```js
// Current (localStorage)
getAll: () => JSON.parse(localStorage.getItem("recipes_db"))

// Replace with (Supabase)
getAll: async () => {
  const { data, error } = await supabase.from("recipes").select("*");
  return data;
}
```

### 2. Replace `AuthService` in `auth.js`

```js
// Current
login: (email, password) => { /* localStorage logic */ }

// Replace with
login: async (email, password) => {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  return { success: !error, user: data?.user, error: error?.message };
}
```

## 11. Connect Supabase (Go Live)

This is the most important section. Follow every step in order.

### Step 1 — Create a free Supabase account

1. Go to [supabase.com](https://supabase.com)
2. Click **"Start your project"** — it's free, no credit card needed
3. Sign up with GitHub or email

### Step 2 — Create a new project

1. Click **"New Project"**
2. Choose your organization (or create one)
3. Fill in:
   - **Project name:** `savor` (or anything)
   - **Database password:** choose a strong password and save it somewhere
   - **Region:** choose the one closest to your users
4. Click **"Create new project"**
5. Wait 1–2 minutes for the project to initialize

### Step 3 — Get your API credentials

1. In your Supabase dashboard, go to **Settings** (gear icon in sidebar)
2. Click **API** in the left menu
3. You will see two things you need:
   - **Project URL** — looks like `https://abcdefghijkl.supabase.co`
   - **anon / public key** — a long string starting with `eyJ...`

### Step 4 — Add credentials to the project

Open `js/supabase.js` and replace the placeholder values:

```js
// BEFORE:
const USE_SUPABASE = false;
const SUPABASE_URL = "https://YOUR_PROJECT_ID.supabase.co";
const SUPABASE_ANON_KEY = "YOUR_ANON_PUBLIC_KEY_HERE";

// AFTER (use your actual values):
const USE_SUPABASE = true;
const SUPABASE_URL = "https://abcdefghijkl.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...";
```

> **Security note:** The `anon` key is safe to put in frontend code. It is designed for public use and is protected by Row Level Security policies. Never use the `service_role` key in frontend code.

### Step 5 — Run the database schema

1. In your Supabase dashboard, go to **SQL Editor** (left sidebar)
2. Click **"New query"**
3. Open the file `supabase-schema.sql` from this project in any text editor
4. Copy the entire contents
5. Paste into the Supabase SQL editor
6. Click **"Run"** (or press Ctrl+Enter)
7. You should see "Success. No rows returned" — this is correct

This creates three tables (`profiles`, `recipes`, `saved_recipes`) and all Row Level Security policies automatically.

### Step 6 — Enable Email Auth in Supabase

1. Go to **Authentication** → **Providers** in the Supabase sidebar
2. Make sure **Email** is enabled (it is by default)
3. For development, go to **Authentication** → **Email Templates** → turn off "Confirm email" (optional, makes testing easier)

### Step 7 — Test the connection

1. Open your site in the browser
2. The yellow demo-mode banner at the top should now be gone
3. Go to `login.html` and register a new account
4. Check your Supabase dashboard → **Authentication** → **Users** — you should see the new user

### Step 8 — Verify data flows to Supabase

1. Log in and go to the Dashboard
2. Add a new recipe
3. Go to Supabase dashboard → **Table Editor** → `recipes` table
4. You should see the recipe you just added

---

## 12. Make the First Admin in Supabase

When using Supabase, there is no auto-seeded admin. You need to create one manually.

### Step 1 — Register your account through the site

Go to `login.html` and register using your real email and a strong password.

### Step 2 — Find your user ID

1. Go to Supabase dashboard → **Authentication** → **Users**
2. Find your email in the list
3. Copy the **UUID** (looks like `550e8400-e29b-41d4-a716-446655440000`)

### Step 3 — Set your role to admin via SQL

1. Go to Supabase → **SQL Editor** → **New query**
2. Run this query (replace with your actual UUID):

```sql
UPDATE public.profiles
SET role = 'admin'
WHERE id = '550e8400-e29b-41d4-a716-446655440000';
```

3. Click **Run**

### Step 4 — Log out and log back in

Log out of the site, then log back in with your account. You will now be redirected to `admin.html` automatically.

### Step 5 — Seed your recipes (optional)

To add the 12 dummy recipes to Supabase:

1. Go to Supabase → **SQL Editor** → **New query**
2. Open `supabase-schema.sql`, find the commented block starting with `/* insert into public.recipes...`
3. Copy the SQL inside `/* ... */` (remove the comment markers)
4. Replace every instance of `'YOUR_ADMIN_USER_ID'` with your actual UUID
5. Run the query

---

## 15. Troubleshooting

### Recipes not showing / appearing twice
The browser has old cached data. Clear it:
1. Open DevTools (F12 or right-click → Inspect)
2. Go to **Application** tab → **Local Storage** → click on your site URL
3. Delete these keys: `recipes_db`, `users`, `current_user`, `saved_recipes`
4. Refresh the page

### "Admin Account" button doesn't work on login page
The admin is seeded when the page loads. If it fails:
1. Clear localStorage (see above)
2. Reload `login.html` — the admin account is re-created automatically

### Supabase connection not working
Check these in order:
1. `USE_SUPABASE = true` in `js/supabase.js`
2. The URL does not end with a slash (`/`)
3. You are using the `anon` key, not the `service_role` key
4. The SQL schema was run successfully (check Supabase → Table Editor for the three tables)
5. Open browser DevTools → Console for specific error messages

### Login works but user is not redirected to dashboard
This usually means the `current_user` key is not being set in localStorage. Open DevTools → Console and look for errors after clicking Sign In.

### Images not loading
Unsplash URLs require an internet connection. If you are offline, images will not appear. Use local images instead (see Section 14).

### Site looks broken on mobile
Make sure `mobile-fixes.css` is linked in the `<head>` of the page:
```html
<link rel="stylesheet" href="css/mobile-fixes.css">
```

### Admin panel shows "Redirecting" but goes to login
Your account does not have `role: "admin"`. In localStorage mode: log in with `admin@savor.app` / `admin1234`. In Supabase mode: run the UPDATE query from Section 12, Step 3.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Markup | HTML5 (semantic) |
| Styling | CSS3 (Grid, Flexbox, Custom Properties) |
| Logic | Vanilla JavaScript ES6+ (async/await) |
| Icons | Phosphor Icons (CDN) |
| Fonts | Google Fonts — Playfair Display + DM Sans |
| Images | Unsplash (direct URLs) |
| Storage (demo) | Browser localStorage |
| Storage (live) | Supabase (PostgreSQL + Auth) |

---

*Built for portfolio use. MIT License — free to use, modify, and deploy.*
