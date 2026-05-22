// data.js — Recipe data & service layer
// Supports Supabase (USE_SUPABASE=true in supabase.js) and localStorage fallback.

const RECIPES_DATA = [
  { id:"r001", title:"Chicken Biryani", image:"https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&q=80", description:"A fragrant, slow-cooked Pakistani biryani layered with spiced chicken, saffron rice, and caramelized onions.", category:"chicken", cuisine:"pakistani", mealType:"dinner", cookingTime:"90 min", saved:false, createdAt:"2024-01-15", author:"admin_001",
    ingredients:["1 kg chicken, bone-in pieces","3 cups basmati rice, soaked 30 min","2 large onions, thinly sliced","1 cup plain yogurt","4 tbsp biryani masala","2 tsp garam masala","1 tsp turmeric","1 tsp red chili powder","4 cloves garlic, minced","1 inch ginger, grated","1/2 cup cooking oil","1/4 cup fresh mint leaves","1/4 cup fresh cilantro","Pinch of saffron in 3 tbsp warm milk","Salt to taste"],
    steps:["Marinate chicken in yogurt, garlic, ginger, biryani masala, red chili, turmeric, and salt for at least 2 hours.","Fry sliced onions in hot oil until deep golden brown. Remove half for garnish.","Add marinated chicken to remaining onions, cook 5 minutes on high, then simmer 20 minutes.","Parboil soaked rice in salted boiling water until 70% cooked. Drain well.","Layer half the rice over the chicken. Sprinkle mint, cilantro, and half the fried onions.","Add remaining rice, drizzle saffron milk over the top.","Cover tightly, cook on very low heat (dum) for 25 minutes.","Gently mix before serving, garnish with remaining fried onions."]
  },
  { id:"r002", title:"Spaghetti Carbonara", image:"https://images.unsplash.com/photo-1612874742237-6526221588e3?w=800&q=80", description:"A classic Roman pasta dish made with eggs, Pecorino Romano, guanciale, and black pepper — creamy without cream.", category:"beef", cuisine:"italian", mealType:"dinner", cookingTime:"25 min", saved:false, createdAt:"2024-01-18", author:"admin_001",
    ingredients:["400g spaghetti","200g guanciale or pancetta, diced","4 large eggs (2 whole + 2 yolks)","100g Pecorino Romano, finely grated","50g Parmesan, grated","2 cloves garlic","Freshly ground black pepper","Salt for pasta water"],
    steps:["Whisk eggs, yolks, and most of the cheese together with generous black pepper.","Cook guanciale over medium heat until crispy. Remove garlic after browning.","Boil spaghetti in well-salted water until al dente. Reserve 1 cup pasta water before draining.","Remove pan from heat. Add hot drained pasta to the guanciale and toss well.","Quickly pour egg mixture over pasta, tossing constantly. Add pasta water gradually to achieve silky sauce.","Serve immediately topped with remaining cheese and cracked pepper."]
  },
  { id:"r003", title:"Kung Pao Chicken", image:"https://images.unsplash.com/photo-1525755662778-989d0524087e?w=800&q=80", description:"A bold Sichuan stir-fry with tender chicken, roasted peanuts, dried chilies, and a savory-spicy sauce.", category:"chicken", cuisine:"chinese", mealType:"lunch", cookingTime:"30 min", saved:false, createdAt:"2024-02-01", author:"admin_001",
    ingredients:["500g chicken breast, diced","1/2 cup roasted peanuts","8–10 dried red chilies","1 tsp Sichuan peppercorns","3 cloves garlic, minced","1 inch ginger, minced","3 green onions, chopped","2 tbsp soy sauce","1 tbsp dark soy sauce","1 tbsp rice vinegar","1 tbsp hoisin sauce","1 tsp sesame oil","1 tsp cornstarch","2 tbsp vegetable oil"],
    steps:["Marinate chicken in 1 tbsp soy sauce, cornstarch, and a splash of oil for 15 minutes.","Mix remaining soy sauces, rice vinegar, hoisin, and sesame oil into a sauce. Set aside.","Heat wok on high. Stir-fry dried chilies and Sichuan peppercorns for 30 seconds until fragrant.","Add chicken and stir-fry on high heat until golden, about 4–5 minutes.","Add garlic and ginger, toss for 30 seconds. Pour sauce over and toss to coat.","Add peanuts and green onions, toss once more and serve immediately with steamed rice."]
  },
  { id:"r004", title:"Avocado Toast with Poached Eggs", image:"https://images.unsplash.com/photo-1525351484163-7529414344d8?w=800&q=80", description:"Creamy smashed avocado on toasted sourdough topped with perfectly poached eggs and chili flakes.", category:"veg", cuisine:"american", mealType:"breakfast", cookingTime:"15 min", saved:false, createdAt:"2024-02-05", author:"admin_001",
    ingredients:["2 slices sourdough bread","1 ripe avocado","2 large eggs","1 tbsp white vinegar","1/2 lemon, juiced","Chili flakes","Salt and black pepper","Fresh microgreens or arugula","Olive oil drizzle"],
    steps:["Toast sourdough until golden and firm.","Mash avocado with lemon juice, salt, and pepper.","Bring a deep pan of water to a gentle simmer. Add white vinegar.","Crack each egg into a small cup. Swirl the water gently, then slide eggs in. Poach 3–4 minutes.","Spread mashed avocado generously on toast.","Top each slice with a poached egg. Season with chili flakes, a drizzle of olive oil, and microgreens."]
  },
  { id:"r005", title:"Turkish Kebab Platter", image:"https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=800&q=80", description:"Smoky, chargrilled beef and lamb kofta kebabs served with flatbread, salad, and yogurt dip.", category:"beef", cuisine:"turkish", mealType:"dinner", cookingTime:"40 min", saved:false, createdAt:"2024-02-10", author:"admin_001",
    ingredients:["500g ground beef","250g ground lamb","1 medium onion, grated","3 cloves garlic, minced","2 tbsp fresh parsley","1 tsp cumin","1 tsp paprika","1/2 tsp cinnamon","1/2 tsp allspice","Salt and pepper","Skewers","Flatbread, tomatoes, onion to serve","1 cup yogurt, garlic, mint for dip"],
    steps:["Combine beef, lamb, grated onion, garlic, parsley, and all spices. Mix thoroughly for 3–4 minutes.","Cover and refrigerate mixture for at least 1 hour.","Divide into portions and mold firmly around skewers.","Grill over high heat 10–12 minutes, turning occasionally until charred on all sides.","Mix yogurt with minced garlic, chopped mint, salt for the dip.","Serve kebabs on warm flatbread with tomatoes, onion rings, parsley, and yogurt dip."]
  },
  { id:"r006", title:"Tiramisu", image:"https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&q=80", description:"A velvety Italian dessert of espresso-soaked ladyfingers layered with mascarpone cream and dusted with cocoa.", category:"veg", cuisine:"italian", mealType:"dessert", cookingTime:"30 min + 6 hr chill", saved:false, createdAt:"2024-02-14", author:"admin_001",
    ingredients:["300g ladyfinger biscuits","500g mascarpone cheese","4 large eggs, separated","100g caster sugar","300ml strong espresso, cooled","3 tbsp coffee liqueur (optional)","Unsweetened cocoa powder","Dark chocolate shavings"],
    steps:["Whisk egg yolks with sugar until pale and thick, about 5 minutes.","Fold mascarpone into the egg yolk mixture until smooth.","Whisk egg whites to stiff peaks. Gently fold into mascarpone mixture.","Mix cooled espresso with liqueur in a shallow bowl.","Quickly dip each ladyfinger in espresso (1 second per side) and arrange a layer in a dish.","Spread half the mascarpone cream over the first layer.","Repeat with remaining ladyfingers and cream. Smooth the top.","Refrigerate for at least 6 hours. Dust with cocoa before serving."]
  },
  { id:"r007", title:"Grilled Salmon with Lemon Herb Butter", image:"https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=800&q=80", description:"Pan-seared salmon fillets finished with a fragrant lemon, garlic, and herb butter sauce.", category:"seafood", cuisine:"american", mealType:"dinner", cookingTime:"20 min", saved:false, createdAt:"2024-02-20", author:"admin_001",
    ingredients:["4 salmon fillets, skin-on","4 tbsp unsalted butter","3 cloves garlic, minced","1 lemon, zested and juiced","2 tbsp fresh dill","2 tbsp fresh parsley","1 tbsp olive oil","Salt and white pepper"],
    steps:["Pat salmon dry and season generously with salt and white pepper on both sides.","Heat olive oil in a heavy skillet over high heat until shimmering.","Place salmon skin-side down. Press gently. Cook 4 minutes until skin is crispy.","Flip and cook 2–3 more minutes until just cooked through.","Remove salmon. Add butter and garlic to pan, cook 1 minute.","Add lemon juice, zest, dill, and parsley. Spoon sauce over salmon and serve immediately."]
  },
  { id:"r008", title:"Nihari", image:"https://images.unsplash.com/photo-1574653853027-5382a3d23a15?w=800&q=80", description:"A slow-cooked Pakistani beef stew simmered overnight with whole spices and wheat flour thickening.", category:"beef", cuisine:"pakistani", mealType:"breakfast", cookingTime:"5 hr", saved:false, createdAt:"2024-03-01", author:"admin_001",
    ingredients:["1 kg beef shank or knuckle","1/2 cup ghee or oil","2 large onions, finely sliced","4 tbsp nihari masala","2 tsp ginger powder","1 tsp fennel seeds","1/4 cup whole wheat flour","6 cups water","Salt to taste","Ginger julienne, lemon, cilantro, green chilies for garnish"],
    steps:["Fry onions in ghee until deeply golden. Add nihari masala, ginger powder, and fennel.","Add beef and brown on all sides for 8–10 minutes.","Add water and salt. Bring to boil, then reduce to very low heat.","Simmer covered for 4–5 hours until beef is fall-apart tender.","Mix wheat flour with water to a smooth paste, stir into the stew to thicken.","Simmer 15 more minutes. Serve topped with ginger, green chilies, lemon, and cilantro."]
  },
  { id:"r009", title:"Margherita Pizza", image:"https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=80", description:"A Neapolitan classic — thin crispy crust topped with San Marzano tomato sauce, fresh mozzarella, and basil.", category:"veg", cuisine:"italian", mealType:"lunch", cookingTime:"20 min", saved:false, createdAt:"2024-03-05", author:"admin_001",
    ingredients:["250g pizza dough","150ml San Marzano tomato sauce","200g fresh mozzarella, torn","Fresh basil leaves","2 tbsp extra virgin olive oil","Salt and black pepper","Semolina for dusting"],
    steps:["Preheat oven to maximum (250°C) with a pizza stone inside for 45 minutes.","Stretch dough by hand on a floured surface into a thin round.","Spread tomato sauce thinly, leaving 1.5cm border for the crust.","Scatter torn mozzarella pieces evenly over sauce.","Slide pizza onto hot stone. Bake 8–10 minutes until blistered and bubbly.","Remove from oven. Top with fresh basil leaves and a drizzle of olive oil."]
  },
  { id:"r010", title:"Prawn Pad Thai", image:"https://images.unsplash.com/photo-1569562211093-4ed0d0758359?w=800&q=80", description:"Thailand's iconic stir-fried rice noodles with prawns, egg, tamarind sauce, and crunchy peanuts.", category:"seafood", cuisine:"thai", mealType:"dinner", cookingTime:"20 min", saved:false, createdAt:"2024-03-10", author:"admin_001",
    ingredients:["300g rice noodles, soaked","300g large prawns, peeled","3 eggs, lightly beaten","3 tbsp tamarind paste","2 tbsp fish sauce","1 tbsp oyster sauce","1 tbsp palm sugar","3 cloves garlic","2 shallots","1 cup bean sprouts","3 green onions","1/2 cup roasted peanuts, crushed","Lime wedges, chili flakes to serve"],
    steps:["Mix tamarind paste, fish sauce, oyster sauce, and sugar into a pad Thai sauce.","Heat wok over very high heat with oil. Stir-fry garlic and shallots 30 seconds.","Add prawns and cook until pink, about 2 minutes. Push to side of wok.","Add eggs to the center, scramble until just set, then mix with prawns.","Add drained noodles and pad Thai sauce. Toss vigorously for 2–3 minutes.","Add bean sprouts and green onions, toss briefly.","Serve topped with crushed peanuts, lime wedge, and chili flakes."]
  },
  { id:"r011", title:"Classic Pancakes", image:"https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=800&q=80", description:"Fluffy American-style pancakes with golden edges, served with maple syrup and fresh berries.", category:"veg", cuisine:"american", mealType:"breakfast", cookingTime:"20 min", saved:false, createdAt:"2024-03-15", author:"admin_001",
    ingredients:["1.5 cups all-purpose flour","2 tsp baking powder","1 tbsp sugar","1/2 tsp salt","1.25 cups whole milk","1 large egg","3 tbsp melted butter","1 tsp vanilla extract","Butter for cooking","Maple syrup and berries to serve"],
    steps:["Whisk together flour, baking powder, sugar, and salt.","Whisk milk, egg, melted butter, and vanilla in a separate bowl.","Pour wet ingredients into dry. Mix until just combined — lumps are fine. Do not overmix.","Rest batter 5 minutes.","Heat a non-stick pan over medium heat. Brush lightly with butter.","Pour 1/4 cup batter per pancake. Cook until bubbles form on surface, about 2 minutes.","Flip and cook 1–2 more minutes until golden. Serve with maple syrup and berries."]
  },
  { id:"r012", title:"Chocolate Lava Cake", image:"https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=800&q=80", description:"Warm dark chocolate cakes with a molten flowing center, served with vanilla ice cream.", category:"veg", cuisine:"french", mealType:"dessert", cookingTime:"25 min", saved:false, createdAt:"2024-03-20", author:"admin_001",
    ingredients:["200g dark chocolate (70%), chopped","150g unsalted butter","4 eggs + 4 yolks","150g caster sugar","60g all-purpose flour","1 tsp vanilla extract","Pinch of salt","Cocoa powder for dusting ramekins","Vanilla ice cream to serve"],
    steps:["Preheat oven to 220°C / 425°F. Butter 6 ramekins and dust with cocoa powder.","Melt chocolate and butter together over a double boiler. Stir until smooth. Cool slightly.","Whisk eggs, yolks, and sugar until pale and slightly thick.","Fold chocolate mixture into egg mixture with vanilla and salt.","Sift in flour and fold until just combined.","Divide batter among ramekins.","Bake exactly 12–14 minutes — edges should be set but center still jiggles.","Rest 1 minute, then invert onto plates. Serve immediately with ice cream."]
  }
];

// ── RecipeService (async, dual-mode) ────────────────────────
const RecipeService = {

  getAll: async () => {
    if (isSupabaseEnabled()) {
      const sb = getSupabase();
      const { data, error } = await sb
        .from("recipes").select("*, profiles(name)")
        .order("created_at", { ascending: false });
      if (error) { console.error("SB getAll:", error.message); return []; }
      return (data || []).map(_mapFromDb);
    }
    const stored = localStorage.getItem("recipes_db");
    if (stored) return JSON.parse(stored);
    localStorage.setItem("recipes_db", JSON.stringify(RECIPES_DATA));
    return RECIPES_DATA;
  },

  getById: async (id) => {
    if (isSupabaseEnabled()) {
      const sb = getSupabase();
      const { data, error } = await sb
        .from("recipes").select("*, profiles(name)")
        .eq("id", id).single();
      if (error) { console.error("SB getById:", error.message); return null; }
      return _mapFromDb(data);
    }
    const all = JSON.parse(localStorage.getItem("recipes_db") || "[]");
    return all.find(r => r.id === id) || null;
  },

  create: async (recipe) => {
    if (isSupabaseEnabled()) {
      const sb = getSupabase();
      const { data: { user } } = await sb.auth.getUser();
      const { data, error } = await sb.from("recipes")
        .insert([{ title: recipe.title, image: recipe.image, description: recipe.description, category: recipe.category, cuisine: recipe.cuisine, meal_type: recipe.mealType, ingredients: recipe.ingredients, steps: recipe.steps, cooking_time: recipe.cookingTime, author_id: recipe.author || user?.id }])
        .select().single();
      if (error) { console.error("SB create:", error.message); return null; }
      return _mapFromDb(data);
    }
    const user = AuthService.getCurrentUser();
    const all = JSON.parse(localStorage.getItem("recipes_db") || JSON.stringify(RECIPES_DATA));
    const r = { ...recipe, id: "r" + Date.now(), saved: false, createdAt: new Date().toISOString().slice(0,10), author: recipe.author || user?.id || "guest" };
    all.unshift(r);
    localStorage.setItem("recipes_db", JSON.stringify(all));
    return r;
  },

  update: async (id, updates) => {
    if (isSupabaseEnabled()) {
      const sb = getSupabase();
      const { data, error } = await sb.from("recipes")
        .update({ title: updates.title, image: updates.image, description: updates.description, category: updates.category, cuisine: updates.cuisine, meal_type: updates.mealType, ingredients: updates.ingredients, steps: updates.steps, cooking_time: updates.cookingTime })
        .eq("id", id).select().single();
      if (error) { console.error("SB update:", error.message); return null; }
      return _mapFromDb(data);
    }
    const all = JSON.parse(localStorage.getItem("recipes_db") || "[]");
    const idx = all.findIndex(r => r.id === id);
    if (idx === -1) return null;
    all[idx] = { ...all[idx], ...updates };
    localStorage.setItem("recipes_db", JSON.stringify(all));
    return all[idx];
  },

  delete: async (id) => {
    if (isSupabaseEnabled()) {
      const sb = getSupabase();
      const { error } = await sb.from("recipes").delete().eq("id", id);
      if (error) { console.error("SB delete:", error.message); return false; }
      return true;
    }
    let all = JSON.parse(localStorage.getItem("recipes_db") || "[]");
    localStorage.setItem("recipes_db", JSON.stringify(all.filter(r => r.id !== id)));
    return true;
  },

  getSaved: async () => {
    if (isSupabaseEnabled()) {
      const sb = getSupabase();
      const { data: { user } } = await sb.auth.getUser();
      if (!user) return [];
      const { data, error } = await sb.from("saved_recipes")
        .select("recipe_id, recipes(*, profiles(name))").eq("user_id", user.id);
      if (error) { console.error("SB getSaved:", error.message); return []; }
      return (data || []).map(row => _mapFromDb(row.recipes));
    }
    const savedIds = JSON.parse(localStorage.getItem("saved_recipes") || "[]");
    const all = JSON.parse(localStorage.getItem("recipes_db") || "[]");
    return all.filter(r => savedIds.includes(r.id));
  },

  toggleSave: async (id) => {
    if (isSupabaseEnabled()) {
      const sb = getSupabase();
      const { data: { user } } = await sb.auth.getUser();
      if (!user) return false;
      const { data: ex } = await sb.from("saved_recipes").select("recipe_id").eq("user_id", user.id).eq("recipe_id", id).maybeSingle();
      if (ex) { await sb.from("saved_recipes").delete().eq("user_id", user.id).eq("recipe_id", id); return false; }
      await sb.from("saved_recipes").insert([{ user_id: user.id, recipe_id: id }]);
      return true;
    }
    let saved = JSON.parse(localStorage.getItem("saved_recipes") || "[]");
    if (saved.includes(id)) { saved = saved.filter(s => s !== id); } else { saved.push(id); }
    localStorage.setItem("saved_recipes", JSON.stringify(saved));
    return saved.includes(id);
  },

  isSaved: (id) => {
    const saved = JSON.parse(localStorage.getItem("saved_recipes") || "[]");
    return saved.includes(id);
  },

  getUserRecipes: async (userId) => {
    if (isSupabaseEnabled()) {
      const sb = getSupabase();
      const { data, error } = await sb.from("recipes").select("*").eq("author_id", userId).order("created_at", { ascending: false });
      if (error) { console.error("SB getUserRecipes:", error.message); return []; }
      return (data || []).map(_mapFromDb);
    }
    const all = JSON.parse(localStorage.getItem("recipes_db") || "[]");
    return all.filter(r => r.author === userId);
  },

  filter: async ({ search, mealType, category, cuisine }) => {
    if (isSupabaseEnabled()) {
      const sb = getSupabase();
      let q = sb.from("recipes").select("*, profiles(name)").order("created_at", { ascending: false });
      if (mealType && mealType !== "all") q = q.eq("meal_type", mealType);
      if (category && category !== "all") q = q.eq("category", category);
      if (cuisine && cuisine !== "all") q = q.eq("cuisine", cuisine);
      if (search) q = q.ilike("title", `%${search}%`);
      const { data, error } = await q;
      if (error) { console.error("SB filter:", error.message); return []; }
      return (data || []).map(_mapFromDb);
    }
    let results = JSON.parse(localStorage.getItem("recipes_db") || JSON.stringify(RECIPES_DATA));
    if (search) { const q = search.toLowerCase(); results = results.filter(r => r.title.toLowerCase().includes(q) || r.description.toLowerCase().includes(q) || r.cuisine.toLowerCase().includes(q)); }
    if (mealType && mealType !== "all") results = results.filter(r => r.mealType === mealType);
    if (category && category !== "all") results = results.filter(r => r.category === category);
    if (cuisine && cuisine !== "all") results = results.filter(r => r.cuisine === cuisine);
    return results;
  }
};

function _mapFromDb(r) {
  if (!r) return null;
  return { id: r.id, title: r.title, image: r.image, description: r.description, category: r.category, cuisine: r.cuisine, mealType: r.meal_type || r.mealType, ingredients: r.ingredients || [], steps: r.steps || [], cookingTime: r.cooking_time || r.cookingTime, author: r.author_id || r.author, authorName: r.profiles?.name || null, createdAt: (r.created_at || r.createdAt || "").slice(0,10), saved: false };
}
