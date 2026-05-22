// supabase.js — Supabase client configuration
// ─────────────────────────────────────────────────────────────
// HOW TO SET UP (Free Tier):
//   1. Go to https://supabase.com → "Start your project" (free)
//   2. Create a new project (choose a region close to you)
//   3. Go to Settings → API
//   4. Copy your "Project URL" and "anon public" key below
//   5. Run the SQL in supabase-schema.sql in the Supabase SQL Editor
//   6. Enable Row Level Security on both tables (SQL is included)
//   7. Set USE_SUPABASE = true below
// ─────────────────────────────────────────────────────────────

// ── TOGGLE: set to true once you've filled in your credentials ──
const USE_SUPABASE = false;

// ── YOUR SUPABASE CREDENTIALS (replace these) ──────────────────
const SUPABASE_URL = "https://bzgnanjlaiflrtgivysp.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ6Z25hbmpsYWlmbHJ0Z2l2eXNwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk0MzM5MDcsImV4cCI6MjA5NTAwOTkwN30.nWArcuM2PORvyp6oa3FPbCTaFtiA36twaGR6AQD8MCs";

// ── Supabase Client (loaded via CDN in HTML) ────────────────────
let _supabase = null;

function getSupabase() {
  if (_supabase) return _supabase;
  if (!USE_SUPABASE) return null;
  if (typeof window.supabase === "undefined") {
    console.error("Supabase CDN not loaded. Add the script tag to your HTML.");
    return null;
  }
  _supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  return _supabase;
}

// ── Connection status helper ────────────────────────────────────
function isSupabaseEnabled() {
  return USE_SUPABASE && SUPABASE_URL !== "https://bzgnanjlaiflrtgivysp.supabase.co";
}

// ── Safety shim: ensure functions exist even before supabase.js loads ──
// (Defined here so every page that loads this file is protected)
if (typeof isSupabaseEnabled === 'undefined') {
  window.isSupabaseEnabled = function() {
    return typeof USE_SUPABASE !== 'undefined' && USE_SUPABASE &&
           typeof SUPABASE_URL !== 'undefined' && SUPABASE_URL !== "https://bzgnanjlaiflrtgivysp.supabase.co";
  };
}
if (typeof getSupabase === 'undefined') {
  window.getSupabase = function() {
    if (!_supabase && isSupabaseEnabled()) {
      _supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    }
    return _supabase;
  };
}
