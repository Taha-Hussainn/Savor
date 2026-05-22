-- ============================================================
-- SAVOR — Supabase Database Schema
-- Run this entire file in the Supabase SQL Editor
-- Dashboard → SQL Editor → New Query → Paste → Run
-- ============================================================

-- ── 1. PROFILES TABLE ──────────────────────────────────────
-- Extends Supabase auth.users with name + role
create table if not exists public.profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  name        text not null,
  role        text not null default 'user' check (role in ('user', 'admin')),
  avatar_url  text,
  created_at  timestamptz not null default now()
);

-- Auto-create a profile row when a user signs up
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer as $$
begin
  insert into public.profiles (id, name, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'name', split_part(new.email, '@', 1)),
    coalesce(new.raw_user_meta_data->>'role', 'user')
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- ── 2. RECIPES TABLE ───────────────────────────────────────
create table if not exists public.recipes (
  id           uuid primary key default gen_random_uuid(),
  title        text not null,
  image        text,
  description  text,
  category     text check (category in ('chicken','beef','seafood','veg')),
  cuisine      text check (cuisine in ('pakistani','italian','chinese','turkish','american','thai','french')),
  meal_type    text check (meal_type in ('breakfast','lunch','dinner','dessert')),
  ingredients  text[] not null default '{}',
  steps        text[] not null default '{}',
  cooking_time text,
  author_id    uuid references public.profiles(id) on delete set null,
  created_at   timestamptz not null default now()
);

-- ── 3. SAVED RECIPES TABLE ─────────────────────────────────
create table if not exists public.saved_recipes (
  user_id    uuid not null references public.profiles(id) on delete cascade,
  recipe_id  uuid not null references public.recipes(id) on delete cascade,
  saved_at   timestamptz not null default now(),
  primary key (user_id, recipe_id)
);

-- ── 4. ROW LEVEL SECURITY ──────────────────────────────────

-- Profiles: public read, own write
alter table public.profiles enable row level security;
create policy "Profiles are publicly readable"
  on public.profiles for select using (true);
create policy "Users can update own profile"
  on public.profiles for update using (auth.uid() = id);

-- Recipes: public read, auth write own, admin all
alter table public.recipes enable row level security;
create policy "Recipes are publicly readable"
  on public.recipes for select using (true);
create policy "Authenticated users can insert recipes"
  on public.recipes for insert with check (auth.uid() = author_id);
create policy "Authors can update own recipes"
  on public.recipes for update using (auth.uid() = author_id);
create policy "Authors can delete own recipes"
  on public.recipes for delete using (auth.uid() = author_id);
create policy "Admins can update any recipe"
  on public.recipes for update using (
    exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
  );
create policy "Admins can delete any recipe"
  on public.recipes for delete using (
    exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
  );

-- Saved recipes: own only
alter table public.saved_recipes enable row level security;
create policy "Users can view own saved recipes"
  on public.saved_recipes for select using (auth.uid() = user_id);
create policy "Users can save recipes"
  on public.saved_recipes for insert with check (auth.uid() = user_id);
create policy "Users can unsave recipes"
  on public.saved_recipes for delete using (auth.uid() = user_id);

-- ── 5. SEED DUMMY RECIPES ──────────────────────────────────
-- Run this block separately AFTER registering your admin account
-- Replace 'YOUR_ADMIN_USER_ID' with your actual UUID from auth.users

/*
insert into public.recipes (title, image, description, category, cuisine, meal_type, ingredients, steps, cooking_time, author_id)
values
(
  'Chicken Biryani',
  'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&q=80',
  'A fragrant, slow-cooked Pakistani biryani layered with spiced chicken, saffron rice, and caramelized onions.',
  'chicken', 'pakistani', 'dinner',
  ARRAY['1 kg chicken, bone-in pieces','3 cups basmati rice, soaked 30 min','2 large onions, thinly sliced','1 cup plain yogurt','4 tbsp biryani masala','2 tsp garam masala','Salt to taste'],
  ARRAY['Marinate chicken in yogurt and spices for 2 hours.','Fry onions until golden brown.','Cook chicken in onions until tender.','Layer rice over chicken, add saffron milk.','Dum cook on very low heat for 25 minutes.'],
  '90 min',
  'YOUR_ADMIN_USER_ID'
),
(
  'Spaghetti Carbonara',
  'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800&q=80',
  'A classic Roman pasta dish made with eggs, Pecorino Romano, guanciale, and black pepper.',
  'beef', 'italian', 'dinner',
  ARRAY['400g spaghetti','200g guanciale','4 eggs','100g Pecorino Romano','Black pepper','Salt'],
  ARRAY['Cook guanciale until crispy.','Boil pasta al dente, reserve pasta water.','Whisk eggs with cheese and pepper.','Off heat, combine pasta with guanciale then egg mix.','Add pasta water to achieve silky sauce.'],
  '25 min',
  'YOUR_ADMIN_USER_ID'
);
*/

-- ── 6. HELPFUL VIEWS ───────────────────────────────────────

-- Recipes with author name (useful for admin table)
create or replace view public.recipes_with_author as
  select
    r.*,
    p.name as author_name,
    p.role as author_role
  from public.recipes r
  left join public.profiles p on r.author_id = p.id;

-- User recipe counts (useful for admin users table)
create or replace view public.user_recipe_counts as
  select
    p.id,
    p.name,
    p.role,
    p.created_at,
    count(r.id) as recipe_count
  from public.profiles p
  left join public.recipes r on r.author_id = p.id
  group by p.id, p.name, p.role, p.created_at;
