// auth.js — Auth service (Supabase Auth or localStorage fallback)

// ── Seed default admin (localStorage mode only) ───────────
(function seedAdmin() {
  if (isSupabaseEnabled()) return;
  const users = JSON.parse(localStorage.getItem("users") || "[]");
  if (!users.find(u => u.email === "admin@savor.app")) {
    users.unshift({ id:"admin_001", name:"Savor Admin", email:"admin@savor.app", password:"admin1234", role:"admin", createdAt: new Date().toISOString() });
    localStorage.setItem("users", JSON.stringify(users));
  }
})();

const AuthService = {

  // ── REGISTER ────────────────────────────────────────────────
  register: async (name, email, password) => {
    if (isSupabaseEnabled()) {
      const sb = getSupabase();
      const { data, error } = await sb.auth.signUp({
        email, password,
        options: { data: { name, role: "user" } }
      });
      if (error) return { success: false, error: error.message };
      return { success: true, user: { id: data.user.id, name, email, role: "user" } };
    }
    // localStorage
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    if (users.find(u => u.email === email)) return { success: false, error: "Email already registered." };
    const user = { id: "user_" + Date.now(), name, email, password, role: "user", createdAt: new Date().toISOString() };
    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));
    const { password: _, ...safe } = user;
    localStorage.setItem("current_user", JSON.stringify(safe));
    return { success: true, user: safe };
  },

  // ── LOGIN ───────────────────────────────────────────────────
  login: async (email, password) => {
    if (isSupabaseEnabled()) {
      const sb = getSupabase();
      const { data, error } = await sb.auth.signInWithPassword({ email, password });
      if (error) return { success: false, error: error.message };
      // Fetch profile for role
      const { data: profile } = await sb.from("profiles").select("name, role").eq("id", data.user.id).single();
      const safeUser = { id: data.user.id, name: profile?.name || email.split("@")[0], email, role: profile?.role || "user" };
      localStorage.setItem("current_user", JSON.stringify(safeUser));
      return { success: true, user: safeUser };
    }
    // localStorage
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) return { success: false, error: "Invalid email or password." };
    const { password: _, ...safe } = user;
    localStorage.setItem("current_user", JSON.stringify(safe));
    return { success: true, user: safe };
  },

  // ── LOGOUT ──────────────────────────────────────────────────
  logout: async () => {
    if (isSupabaseEnabled()) {
      const sb = getSupabase();
      await sb.auth.signOut();
    }
    localStorage.removeItem("current_user");
    window.location.href = "index.html";
  },

  // ── CURRENT USER ────────────────────────────────────────────
  getCurrentUser: () => {
    const u = localStorage.getItem("current_user");
    return u ? JSON.parse(u) : null;
  },

  isLoggedIn: () => !!localStorage.getItem("current_user"),
  isAdmin: () => AuthService.getCurrentUser()?.role === "admin",

  // ── UPDATE PROFILE ──────────────────────────────────────────
  updateProfile: async (updates) => {
    const current = AuthService.getCurrentUser();
    if (!current) return false;
    if (isSupabaseEnabled()) {
      const sb = getSupabase();
      const { error } = await sb.from("profiles").update(updates).eq("id", current.id);
      if (error) { console.error("SB updateProfile:", error.message); return false; }
    } else {
      const users = JSON.parse(localStorage.getItem("users") || "[]");
      const idx = users.findIndex(u => u.id === current.id);
      if (idx !== -1) { users[idx] = { ...users[idx], ...updates }; localStorage.setItem("users", JSON.stringify(users)); }
    }
    const updated = { ...current, ...updates };
    localStorage.setItem("current_user", JSON.stringify(updated));
    return true;
  }
};

// ── UserService — manages all platform users ─────────────────
const UserService = {
  getAll: async () => {
    if (isSupabaseEnabled()) {
      const sb = getSupabase();
      const { data, error } = await sb.from("profiles").select("id, name, role, created_at").order("created_at");
      if (error) { console.error("SB users getAll:", error.message); return []; }
      return data || [];
    }
    return JSON.parse(localStorage.getItem("users") || "[]").map(u => { const { password: _, ...s } = u; return s; });
  },

  getById: (id) => {
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const u = users.find(u => u.id === id);
    if (!u) return null;
    const { password: _, ...safe } = u;
    return safe;
  },

  delete: async (id) => {
    if (id === "admin_001") return false;
    if (isSupabaseEnabled()) {
      // Note: deleting auth users requires service_role key (server-side only)
      // For now delete from profiles only — user can no longer log in but auth record remains
      const sb = getSupabase();
      const { error } = await sb.from("profiles").delete().eq("id", id);
      if (error) { console.error("SB user delete:", error.message); return false; }
      await sb.from("recipes").delete().eq("author_id", id);
      return true;
    }
    let users = JSON.parse(localStorage.getItem("users") || "[]");
    users = users.filter(u => u.id !== id);
    localStorage.setItem("users", JSON.stringify(users));
    let recipes = JSON.parse(localStorage.getItem("recipes_db") || "[]");
    localStorage.setItem("recipes_db", JSON.stringify(recipes.filter(r => r.author !== id)));
    return true;
  },

  setRole: async (id, role) => {
    if (isSupabaseEnabled()) {
      const sb = getSupabase();
      const { error } = await sb.from("profiles").update({ role }).eq("id", id);
      if (error) { console.error("SB setRole:", error.message); return false; }
      return true;
    }
    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const idx = users.findIndex(u => u.id === id);
    if (idx === -1) return false;
    users[idx].role = role;
    localStorage.setItem("users", JSON.stringify(users));
    return true;
  },

  getRecipeCount: (userId) => {
    const recipes = JSON.parse(localStorage.getItem("recipes_db") || "[]");
    return recipes.filter(r => r.author === userId).length;
  }
};

// ── Guards ───────────────────────────────────────────────────
function requireAuth() { if (!AuthService.isLoggedIn()) window.location.href = "login.html"; }
function requireAdmin() { if (!AuthService.isLoggedIn() || !AuthService.isAdmin()) window.location.href = "login.html"; }

// ── Update nav based on auth state ───────────────────────────
function updateNavAuth() {
  const user = AuthService.getCurrentUser();
  const area = document.getElementById("nav-auth");
  if (!area) return;
  if (user) {
    const link = user.role === "admin"
      ? `<a href="admin.html" class="btn btn-ghost" style="color:var(--gold);"><i class="ph ph-shield-check"></i> Admin</a>`
      : `<a href="dashboard.html" class="btn btn-ghost"><i class="ph ph-user-circle"></i> ${user.name.split(" ")[0]}</a>`;
    area.innerHTML = `${link}<button class="btn btn-primary" onclick="AuthService.logout()">Sign Out</button>`;
  } else {
    area.innerHTML = `<a href="login.html" class="btn btn-ghost">Sign In</a><a href="login.html#register" class="btn btn-primary">Get Started</a>`;
  }
}
