
// =====================================
// NUTRILIFE - GLOBAL FOOD & WELLNESS
// =====================================

// Food nutrient values are approximate per 100 g.
// Actual values vary by variety and preparation.

const foods = [
  {
    id:1, name:"Apple", category:"fruit", region:"International",
    calories:52, protein:0.3, fibre:2.4, carbs:13.8,
    benefit:"Provides fibre and vitamin C. Whole apples are a source of dietary fibre.",
    nutrients:"Carbohydrates, fibre, vitamin C",
    image:"https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=500"
  },
  {
    id:2, name:"Banana", category:"fruit", region:"South Indian",
    calories:89, protein:1.1, fibre:2.6, carbs:22.8,
    benefit:"Provides carbohydrates, potassium and vitamin B6.",
    nutrients:"Potassium, vitamin B6, fibre",
    image:"https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500"
  },
  {
    id:3, name:"Guava", category:"fruit", region:"Indian",
    calories:68, protein:2.6, fibre:5.4, carbs:14.3,
    benefit:"A source of vitamin C and dietary fibre.",
    nutrients:"Vitamin C, fibre, folate",
    image:"https://images.unsplash.com/photo-1536511132770-e5058c2a1f34?w=500"
  },
  {
    id:4, name:"Spinach", category:"vegetable", region:"Indian",
    calories:23, protein:2.9, fibre:2.2, carbs:3.6,
    benefit:"Provides folate, vitamin K and other micronutrients.",
    nutrients:"Folate, vitamin K, iron",
    image:"https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500"
  },
  {
    id:5, name:"Carrot", category:"vegetable", region:"International",
    calories:41, protein:0.9, fibre:2.8, carbs:9.6,
    benefit:"Contains beta-carotene, which the body can convert into vitamin A.",
    nutrients:"Beta-carotene, fibre, potassium",
    image:"https://images.unsplash.com/photo-1445282768818-728615cc910a?w=500"
  },
  {
    id:6, name:"Oats", category:"grain", region:"International",
    calories:389, protein:16.9, fibre:10.6, carbs:66.3,
    benefit:"Whole oats provide fibre, including beta-glucan.",
    nutrients:"Fibre, magnesium, manganese",
    image:"https://images.unsplash.com/photo-1517673132405-a56a62b18caf?w=500"
  },
  {
    id:7, name:"Ragi (Finger Millet)", category:"grain", region:"South Indian",
    calories:336, protein:7.3, fibre:11.5, carbs:72,
    benefit:"A traditional millet containing fibre and minerals, including calcium.",
    nutrients:"Calcium, fibre, iron",
    image:"https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500"
  },
  {
    id:8, name:"Brown Rice (Cooked)", category:"grain", region:"Asian",
    calories:123, protein:2.7, fibre:1.6, carbs:25.6,
    benefit:"Provides carbohydrates and some dietary fibre.",
    nutrients:"Carbohydrates, fibre, magnesium",
    image:"https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=500"
  },
  {
    id:9, name:"Chickpeas (Cooked)", category:"protein", region:"Indian",
    calories:164, protein:8.9, fibre:7.6, carbs:27.4,
    benefit:"A plant protein source that also provides fibre and folate.",
    nutrients:"Protein, fibre, folate",
    image:"https://images.unsplash.com/photo-1515543904379-3d757afe72e4?w=500"
  },
  {
    id:10, name:"Lentils (Cooked)", category:"protein", region:"Indian",
    calories:116, protein:9, fibre:7.9, carbs:20.1,
    benefit:"Provides plant protein, fibre and iron.",
    nutrients:"Protein, iron, folate",
    image:"https://images.unsplash.com/photo-1515543904379-3d757afe72e4?w=500"
  },
  {
    id:11, name:"Egg (Boiled)", category:"protein", region:"International",
    calories:155, protein:12.6, fibre:0, carbs:1.1,
    benefit:"Provides complete protein, vitamin B12 and choline.",
    nutrients:"Protein, vitamin B12, choline",
    image:"https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=500"
  },
  {
    id:12, name:"Plain Yogurt", category:"dairy", region:"International",
    calories:61, protein:3.5, fibre:0, carbs:4.7,
    benefit:"Provides protein and calcium. Nutrient content varies by type.",
    nutrients:"Calcium, protein, vitamin B12",
    image:"https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500"
  },
  {
    id:13, name:"Broccoli", category:"vegetable", region:"International",
    calories:34, protein:2.8, fibre:2.6, carbs:6.6,
    benefit:"Contains vitamin C, vitamin K and fibre.",
    nutrients:"Vitamin C, vitamin K, fibre",
    image:"https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=500"
  },
  {
    id:14, name:"Avocado", category:"fruit", region:"International",
    calories:160, protein:2, fibre:6.7, carbs:8.5,
    benefit:"Contains unsaturated fats and dietary fibre.",
    nutrients:"Unsaturated fats, fibre, potassium",
    image:"https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=500"
  },
  {
    id:15, name:"Sweet Potato (Cooked)", category:"vegetable", region:"Indian",
    calories:76, protein:1.4, fibre:2.5, carbs:17.7,
    benefit:"Provides carbohydrates, fibre and beta-carotene in orange varieties.",
    nutrients:"Carbohydrates, fibre, vitamin A precursor",
    image:"https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=500"
  }
];

// =====================================
// RECIPES
// =====================================

const recipes = [
  {
    name:"Vegetable Oats Upma",
    origin:"Indian · South Indian",
    time:"15 minutes",
    type:"Breakfast",
    image:"https://images.unsplash.com/photo-1517673132405-a56a62b18caf?w=500",
    ingredients:["1 cup oats","1/2 cup mixed vegetables","1 tsp oil","Mustard seeds","Curry leaves","Water and salt"],
    method:["Heat oil in a pan and add mustard seeds.","Add curry leaves and chopped vegetables.","Cook vegetables until tender.","Add water and oats.","Stir and cook until soft. Serve warm."],
    benefit:"Oats provide fibre. Vegetables add colour and micronutrients."
  },
  {
    name:"Chickpea Sundal",
    origin:"Tamil Nadu · Indian",
    time:"15 minutes",
    type:"Snack",
    image:"https://images.unsplash.com/photo-1515543904379-3d757afe72e4?w=500",
    ingredients:["1 cup cooked chickpeas","Grated coconut","Mustard seeds","Curry leaves","Lemon juice"],
    method:["Cook soaked chickpeas until soft.","Heat a little oil and add mustard seeds.","Add curry leaves and chickpeas.","Mix with grated coconut and lemon juice."],
    benefit:"Chickpeas provide plant protein, fibre and folate."
  },
  {
    name:"Ragi Dosa",
    origin:"South Indian",
    time:"20 minutes",
    type:"Breakfast",
    image:"https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500",
    ingredients:["1 cup ragi flour","1/4 cup rice flour","Chopped onion","Cumin","Water","Salt"],
    method:["Mix the flours with water.","Add onion, cumin and salt.","Rest the batter for a few minutes.","Spread thinly on a warm pan.","Cook both sides until done."],
    benefit:"Finger millet contributes calcium and dietary fibre."
  },
  {
    name:"Vegetable Millet Bowl",
    origin:"Indian",
    time:"25 minutes",
    type:"Lunch",
    image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500",
    ingredients:["1 cup cooked millet","Mixed vegetables","Cooked beans","Lemon","Herbs"],
    method:["Cook the millet according to its packet instructions.","Steam or cook the vegetables.","Add cooked beans.","Combine everything and season with lemon and herbs."],
    benefit:"Combines grains, vegetables and plant protein sources."
  },
  {
    name:"Mediterranean Chickpea Salad",
    origin:"Mediterranean",
    time:"10 minutes",
    type:"Lunch",
    image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500",
    ingredients:["Cooked chickpeas","Cucumber","Tomato","Olive oil","Lemon","Parsley"],
    method:["Wash and chop the vegetables.","Add cooked chickpeas.","Mix olive oil and lemon juice.","Combine and serve."],
    benefit:"Provides fibre, plant protein and vegetables."
  },
  {
    name:"Fruit and Yogurt Bowl",
    origin:"International",
    time:"5 minutes",
    type:"Snack",
    image:"https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500",
    ingredients:["Plain yogurt","Banana","Apple","Seasonal fruit","Optional nuts"],
    method:["Place yogurt in a bowl.","Wash and cut the fruits.","Add fruit over the yogurt.","Add nuts if desired and serve."],
    benefit:"Combines fruit with a source of protein and calcium."
  }
];

// =====================================
// LANGUAGE
// =====================================

let currentLanguage = "en";

const translations = {
  en: {
    home:"Home",
    explore:"Food Explorer",
    recipes:"Recipes",
    tracker:"My Tracker",
    facts:"Nutrition Facts",
    title:"Eat Well. Live Better.",
    search:"🔍 Search food, e.g. Ragi, Apple, Oats...",
    noFoods:"No foods found. Try another search.",
    add:"Add to diary",
    view:"View details"
  },
  ta: {
    home:"முகப்பு",
    explore:"உணவு தேடல்",
    recipes:"சமையல் குறிப்புகள்",
    tracker:"எனது பதிவு",
    facts:"ஊட்டச்சத்து தகவல்கள்",
    title:"நன்றாக சாப்பிடுங்கள். நலமாக வாழுங்கள்.",
    search:"உணவைத் தேடுங்கள்...",
    noFoods:"உணவு கிடைக்கவில்லை.",
    add:"உணவு பதிவில் சேர்",
    view:"விவரங்களைப் பார்க்க"
  }
};

document.getElementById("language").addEventListener("change", function() {
  currentLanguage = this.value;
  const t = translations[currentLanguage];

  const nav = document.querySelectorAll("#navLinks a");
  [t.home,t.explore,t.recipes,t.tracker,t.facts].forEach((label,i)=>{
    nav[i].textContent = label;
  });

  document.querySelector(".hero h1").innerHTML =
    currentLanguage === "ta"
      ? "நன்றாக சாப்பிடுங்கள்.<br><span>நலமாக வாழுங்கள்.</span>"
      : "Eat Well.<br><span>Live Better.</span>";

  document.getElementById("foodSearch").placeholder = t.search;
  renderFoods();
});

// =====================================
// FOOD EXPLORER
// =====================================

function renderFoods() {
  const search = document.getElementById("foodSearch").value.toLowerCase();
  const category = document.getElementById("foodCategory").value;
  const region = document.getElementById("foodRegion").value;

  const filtered = foods.filter(food => {
    const matchSearch =
      food.name.toLowerCase().includes(search) ||
      food.region.toLowerCase().includes(search) ||
      food.nutrients.toLowerCase().includes(search);

    return matchSearch &&
      (category === "all" || food.category === category) &&
      (region === "all" || food.region === region);
  });

  const grid = document.getElementById("foodGrid");
  grid.innerHTML = "";

  if (!filtered.length) {
    grid.innerHTML = `<div class="empty-message">${translations[currentLanguage].noFoods}</div>`;
    return;
  }

  filtered.forEach(food => {
    const card = document.createElement("article");
    card.className = "food-card";

    const isFav = getFavourites().includes(food.id);

    card.innerHTML = `
      <img src="${food.image}" alt="${food.name}" loading="lazy">
      <div class="card-content">
        <button class="fav-btn" onclick="toggleFavourite(${food.id})" aria-label="Favourite food">
          ${isFav ? "♥" : "♡"}
        </button>
        <span class="tag">${food.region}</span>
        <h3>${food.name}</h3>
        <p>${food.benefit}</p>
        <div class="card-meta">
          <span class="tag">${food.calories} kcal / 100g</span>
          <span class="tag">${food.category}</span>
        </div>
        <button class="card-btn" onclick="showFood(${food.id})">
          ${translations[currentLanguage].view} →
        </button>
        <button class="card-btn" onclick="quickAdd(${food.id})">+ ${translations[currentLanguage].add}</button>
      </div>
    `;

    grid.appendChild(card);
  });
}

function showFood(id) {
  const food = foods.find(f => f.id === id);
  const details = document.getElementById("foodDetails");

  details.innerHTML = `
    <img src="${food.image}" alt="${food.name}" style="width:100%;height:190px;object-fit:cover;border-radius:12px">
    <span class="eyebrow">${food.region}</span>
    <h2>${food.name}</h2>
    <p>${food.benefit}</p>
    <h3>Estimated nutrition per 100 g</h3>
    <div class="stat-grid">
      <div class="stat"><strong>${food.calories}</strong><span>kcal</span></div>
      <div class="stat"><strong>${food.protein} g</strong><span>Protein</span></div>
      <div class="stat"><strong>${food.fibre} g</strong><span>Fibre</span></div>
      <div class="stat"><strong>${food.carbs} g</strong><span>Carbohydrates</span></div>
    </div>
    <h3 style="margin-top:18px">Nutrients</h3>
    <p>${food.nutrients}</p>
    <p class="small-note">Values are approximate per 100 g. Raw/cooked state and food variety affect the values. This is educational information, not a medical recommendation.</p>
    <button class="primary-btn full-btn" onclick="quickAdd(${food.id});closeFood()">Add to diary</button>
  `;

  document.getElementById("foodModal").classList.add("show");
}

function closeFood() {
  document.getElementById("foodModal").classList.remove("show");
}

// =====================================
// RECIPES
// =====================================

function renderRecipes() {
  const grid = document.getElementById("recipeGrid");
  grid.innerHTML = "";

  recipes.forEach((recipe,index) => {
    const card = document.createElement("article");
    card.className = "recipe-card";

    card.innerHTML = `
      <img src="${recipe.image}" alt="${recipe.name}" loading="lazy">
      <div class="card-content">
        <span class="tag">${recipe.origin}</span>
        <h3>${recipe.name}</h3>
        <p>⏱ ${recipe.time} · ${recipe.type}</p>
        <button class="card-btn" onclick="showRecipe(${index})">View full recipe →</button>
      </div>
    `;

    grid.appendChild(card);
  });
}

function showRecipe(index) {
  const r = recipes[index];

  document.getElementById("recipeDetails").innerHTML = `
    <img src="${r.image}" alt="${r.name}" style="width:100%;height:190px;object-fit:cover;border-radius:12px">
    <span class="eyebrow">${r.origin}</span>
    <h2>${r.name}</h2>
    <p>⏱ Preparation and cooking time: ${r.time}</p>
    <h3>Ingredients</h3>
    <ul>${r.ingredients.map(i=>`<li>${i}</li>`).join("")}</ul>
    <h3 style="margin-top:15px">Preparation steps</h3>
    <ol>${r.method.map(m=>`<li>${m}</li>`).join("")}</ol>
    <h3 style="margin-top:15px">Food benefits</h3>
    <p>${r.benefit}</p>
    <p class="small-note">Servings and nutrition depend on ingredient quantities and preparation. Adjust ingredients to suit food preferences and allergies.</p>
    <button class="primary-btn full-btn" onclick="window.print()">Print Recipe</button>
  `;

  document.getElementById("recipeModal").classList.add("show");
}

function closeRecipe() {
  document.getElementById("recipeModal").classList.remove("show");
}

// =====================================
// PROFILE
// =====================================

function openProfile() {
  const profile = JSON.parse(localStorage.getItem("nutrilifeProfile") || "null");

  if(profile) {
    document.getElementById("userName").value = profile.name || "";
    document.getElementById("userAge").value = profile.age || "";
    document.getElementById("userGender").value = profile.gender || "";
    document.getElementById("userCountry").value = profile.country || "";
    document.getElementById("userRegion").value = profile.region || "";
    document.getElementById("userCulture").value = profile.culture || "South Indian";
    document.getElementById("userPreference").value = profile.preference || "Vegetarian";
  }

  document.getElementById("profileModal").classList.add("show");
}

function closeProfile() {
  document.getElementById("profileModal").classList.remove("show");
}

document.getElementById("profileForm").addEventListener("submit",function(e) {
  e.preventDefault();

  const profile = {
    name:document.getElementById("userName").value.trim(),
    age:Number(document.getElementById("userAge").value),
    gender:document.getElementById("userGender").value,
    country:document.getElementById("userCountry").value.trim(),
    region:document.getElementById("userRegion").value.trim(),
    culture:document.getElementById("userCulture").value,
    preference:document.getElementById("userPreference").value
  };

  if(profile.age < 1 || profile.age > 120) {
    alert("Please enter a valid age.");
    return;
  }

  localStorage.setItem("nutrilifeProfile",JSON.stringify(profile));
  updateWelcome(profile);
  closeProfile();
  alert("Your profile has been saved!");
});

function updateWelcome(profile) {
  document.getElementById("welcomeName").textContent =
    "Welcome, " + profile.name + "!";

  document.getElementById("welcomeRegion").textContent =
    [profile.region,profile.country,profile.culture].filter(Boolean).join(" · ") +
    " | Discover food from your culture and around the world.";
}

// =====================================
// FOOD DIARY
// =====================================

let diary = JSON.parse(localStorage.getItem("nutrilifeDiary") || "[]");

function getToday() {
  const d = new Date();
  return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");
}

function saveDiary() {
  localStorage.setItem("nutrilifeDiary",JSON.stringify(diary));
}

function setupFoodSelect() {
  const select = document.getElementById("trackFood");
  select.innerHTML = "";

  foods.forEach(food => {
    const option = document.createElement("option");
    option.value = food.id;
    option.textContent = food.name;
    select.appendChild(option);
  });
}

function addFoodEntry() {
  const id = Number(document.getElementById("trackFood").value);
  const grams = Number(document.getElementById("trackGrams").value);
  const meal = document.getElementById("trackMeal").value;
  const food = foods.find(f=>f.id===id);

  if(!food || !Number.isFinite(grams) || grams<=0 || grams>5000) {
    alert("Enter a valid food quantity.");
    return;
  }

  diary.push({
    id:Date.now(),
    foodId:id,
    name:food.name,
    grams,
    meal,
    date:getToday(),
    protein:food.protein*grams/100,
    fibre:food.fibre*grams/100,
    calories:food.calories*grams/100,
    category:food.category
  });

  saveDiary();
  renderDiary();
}

function quickAdd(id) {
  document.getElementById("trackFood").value = id;
  document.getElementById("trackGrams").value = 100;
  document.getElementById("tracker").scrollIntoView({behavior:"smooth"});
}

function deleteEntry(id) {
  diary = diary.filter(entry=>entry.id!==id);
  saveDiary();
  renderDiary();
}

function clearDiary() {
  if(confirm("Clear all today's food entries?")) {
    diary = diary.filter(entry=>entry.date!==getToday());
    saveDiary();
    renderDiary();
  }
}

function renderDiary() {
  const today = diary.filter(e=>e.date===getToday());
  const list = document.getElementById("diaryList");

  if(!today.length) {
    list.textContent = "No food entries yet. Add your first meal above.";
  } else {
    list.innerHTML = today.map(e=>`
      <div class="diary-item">
        <div>
          <strong>${e.name}</strong>
          <div class="small-note">${e.meal} · ${e.grams} g · ~${e.calories.toFixed(1)} kcal</div>
        </div>
        <button class="delete-btn" onclick="deleteEntry(${e.id})">Remove</button>
      </div>
    `).join("");
  }

  const protein = today.reduce((sum,e)=>sum+e.protein,0);
  const fibre = today.reduce((sum,e)=>sum+e.fibre,0);
  const produce = today
    .filter(e=>e.category==="fruit" || e.category==="vegetable")
    .reduce((sum,e)=>sum+e.grams,0);

  document.getElementById("totalFoods").textContent=today.length;
  document.getElementById("totalProtein").textContent=protein.toFixed(1)+" g";
  document.getElementById("totalFibre").textContent=fibre.toFixed(1)+" g";
  document.getElementById("totalFruits").textContent=produce.toFixed(0)+" g";

  const percentage = Math.min((produce/400)*100,100);
  document.getElementById("produceBar").style.width=percentage+"%";
  document.getElementById("produceText").textContent =
    produce.toFixed(0)+" g recorded · "+percentage.toFixed(0)+
    "% of the 400 g WHO reference for people over 10.";
}

// =====================================
// WATER TRACKER
// =====================================

let water = Number(localStorage.getItem("nutrilifeWater") || 0);
let waterDate = localStorage.getItem("nutrilifeWaterDate");

if(waterDate!==getToday()) {
  water=0;
  localStorage.setItem("nutrilifeWater","0");
  localStorage.setItem("nutrilifeWaterDate",getToday());
}

function updateWater() {
  document.getElementById("waterTotal").textContent=water+" ml";
  localStorage.setItem("nutrilifeWater",water);
  localStorage.setItem("nutrilifeWaterDate",getToday());
}

function addWater(amount) {
  water+=amount;
  updateWater();
}

function resetWater() {
  water=0;
  updateWater();
}

// =====================================
// FAVOURITE FOODS
// =====================================

function getFavourites() {
  return JSON.parse(localStorage.getItem("nutrilifeFavourites") || "[]");
}

function toggleFavourite(id) {
  let fav=getFavourites();

  if(fav.includes(id)) {
    fav=fav.filter(item=>item!==id);
  } else {
    fav.push(id);
  }

  localStorage.setItem("nutrilifeFavourites",JSON.stringify(fav));
  renderFoods();
}

// =====================================
// HABIT CHECKLIST
// =====================================

document.querySelectorAll(".habit-check").forEach((checkbox,index)=>{
  checkbox.addEventListener("change",()=>{
    const checks=[...document.querySelectorAll(".habit-check")];
    const done=checks.filter(c=>c.checked).length;

    document.getElementById("habitStatus").textContent =
      done+" of "+checks.length+" habits marked complete. Keep building balanced habits at your own pace.";

    localStorage.setItem("nutrilifeHabits",JSON.stringify(checks.map(c=>c.checked)));
  });
});

function loadHabits() {
  const saved=JSON.parse(localStorage.getItem("nutrilifeHabits") || "[]");
  document.querySelectorAll(".habit-check").forEach((c,i)=>{
    c.checked=!!saved[i];
  });
}

// =====================================
// NUTRITION QUIZ
// =====================================

const questions = [
  {
    q:"Which nutrient is important for normal digestion?",
    options:["Fibre","Sugar","Salt","Water only"],
    answer:"Fibre",
    explanation:"Dietary fibre supports normal bowel function."
  },
  {
    q:"Which food is a source of plant protein?",
    options:["Chickpeas","Apple","Sugar","Oil"],
    answer:"Chickpeas",
    explanation:"Chickpeas contain plant protein and fibre."
  },
  {
    q:"Which vitamin is associated with normal immune function?",
    options:["Vitamin C","Vitamin D only","Vitamin K only","Vitamin B12 only"],
    answer:"Vitamin C",
    explanation:"Vitamin C contributes to normal immune function."
  },
  {
    q:"Which of these is a whole grain?",
    options:["Oats","White sugar","Butter","Salt"],
    answer:"Oats",
    explanation:"Oats are a whole-grain food."
  },
  {
    q:"Which food is a source of calcium?",
    options:["Milk","Table sugar","Cooking oil","Jam"],
    answer:"Milk",
    explanation:"Milk provides calcium."
  }
];

let quizIndex=0;
let quizAnswered=false;

function renderQuiz() {
  const q=questions[quizIndex];
  quizAnswered=false;

  document.getElementById("quizQuestion").textContent=
    (quizIndex+1)+". "+q.q;

  document.getElementById("quizFeedback").textContent="";

  document.getElementById("quizOptions").innerHTML=
    q.options.map(option=>
      `<button onclick="answerQuiz(this,'${option.replace(/'/g,"\\'")}')">${option}</button>`
    ).join("");
}

function answerQuiz(button,choice) {
  if(quizAnswered) return;
  quizAnswered=true;

  const q=questions[quizIndex];
  const correct=choice===q.answer;

  document.querySelectorAll(".quiz-options button").forEach(b=>{
    b.disabled=true;
  });

  document.getElementById("quizFeedback").textContent=
    (correct?"✓ Correct! ":"Not quite. Correct answer: "+q.answer+". ")+q.explanation;
}

function nextQuestion() {
  if(!quizAnswered) {
    document.getElementById("quizFeedback").textContent=
      "Please select an answer first.";
    return;
  }

  quizIndex=(quizIndex+1)%questions.length;
  renderQuiz();
}

// =====================================
// FEEDBACK FORM
// =====================================

document.getElementById("feedbackForm").addEventListener("submit",function(e) {
  e.preventDefault();

  const feedback={
    name:document.getElementById("feedbackName").value,
    rating:document.getElementById("feedbackRating").value,
    message:document.getElementById("feedbackMessage").value,
    date:new Date().toISOString()
  };

  const saved=JSON.parse(localStorage.getItem("nutrilifeFeedback") || "[]");
  saved.push(feedback);
  localStorage.setItem("nutrilifeFeedback",JSON.stringify(saved));

  document.getElementById("feedbackStatus").textContent=
    "Thank you! Your feedback has been saved in this browser.";

  this.reset();
});

// =====================================
// NAVIGATION
// =====================================

function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("open");
}

document.querySelectorAll("#navLinks a").forEach(link=>{
  link.addEventListener("click",()=>{
    document.getElementById("navLinks").classList.remove("open");
  });
});

// Close popup when clicking outside
document.querySelectorAll(".modal").forEach(modal=>{
  modal.addEventListener("click",e=>{
    if(e.target===modal) modal.classList.remove("show");
  });
});

// =====================================
// INITIALISE WEBSITE
// =====================================

document.getElementById("todayDate").textContent=
  new Date().toLocaleDateString(undefined,{
    day:"numeric",month:"long",year:"numeric"
  });

setupFoodSelect();
renderFoods();
renderRecipes();
renderDiary();
updateWater();
renderQuiz();
loadHabits();

const existingProfile=JSON.parse(localStorage.getItem("nutrilifeProfile") || "null");

if(existingProfile) {
  updateWelcome(existingProfile);
}
