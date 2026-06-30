import React, { useState } from "react";
import { 
  Calculator, 
  BookOpen, 
  Flame, 
  Clock, 
  Droplets, 
  Plus, 
  TrendingUp, 
  Award, 
  Apple, 
  Sparkles, 
  Check, 
  ArrowRight,
  Bell,
  ChevronRight
} from "lucide-react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { WELLNESS_RECIPES, WELLNESS_BLOGS } from "../data";
import { Recipe, BlogPost } from "../types";

export function BmiCalculatorMini() {
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [result, setResult] = useState<{ bmi: number; category: string; color: string; message: string } | null>(null);

  const calculate = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(weight);
    const h = parseFloat(height);
    if (!w || !h) return;

    let bmi = 0;
    if (unit === "metric") {
      // weight in kg, height in cm
      const heightInMeters = h / 100;
      bmi = w / (heightInMeters * heightInMeters);
    } else {
      // weight in lbs, height in inches
      bmi = (w / (h * h)) * 703;
    }

    bmi = Math.round(bmi * 10) / 10;

    let category = "";
    let color = "";
    let message = "";

    if (bmi < 18.5) {
      category = "Underweight";
      color = "from-amber-400 to-orange-400 text-amber-700 bg-amber-50";
      message = "We recommend focusing on rich macronutrients and healthy muscle synthesis.";
    } else if (bmi >= 18.5 && bmi < 24.9) {
      category = "Healthy";
      color = "from-emerald-400 to-teal-500 text-emerald-700 bg-emerald-50";
      message = "Excellent metabolic balance! Maintain this with regular movement and high-fiber foods.";
    } else if (bmi >= 25 && bmi < 29.9) {
      category = "Overweight";
      color = "from-orange-400 to-peach-500 text-orange-700 bg-orange-50";
      message = "Slightly elevated load. A moderate caloric deficit and hydration will optimize this.";
    } else {
      category = "Obese";
      color = "from-red-400 to-rose-500 text-red-700 bg-red-50";
      message = "High metabolic index. Support your health with a professional diet plan and doctor check-ins.";
    }

    setResult({ bmi, category, color, message });
  };

  return (
    <div className="rounded-3xl bg-white border border-gray-100 p-6 shadow-xl shadow-gray-50/50" id="bmi-calc-mini">
      <div className="flex items-center gap-3 mb-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
          <Calculator className="h-5 w-5" />
        </div>
        <div>
          <h3 className="font-semibold text-gray-800 text-lg">Instant BMI & Range Tool</h3>
          <p className="text-xs text-gray-500">Calculate your metabolic mass index immediately</p>
        </div>
      </div>

      <div className="flex gap-2 p-1 bg-gray-50 rounded-xl mb-4">
        <button
          type="button"
          onClick={() => { setUnit("metric"); setWeight(""); setHeight(""); setResult(null); }}
          className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${unit === "metric" ? "bg-white text-emerald-600 shadow-sm" : "text-gray-500 hover:text-gray-800"}`}
        >
          Metric (kg, cm)
        </button>
        <button
          type="button"
          onClick={() => { setUnit("imperial"); setWeight(""); setHeight(""); setResult(null); }}
          className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all ${unit === "imperial" ? "bg-white text-emerald-600 shadow-sm" : "text-gray-500 hover:text-gray-800"}`}
        >
          Imperial (lbs, in)
        </button>
      </div>

      <form onSubmit={calculate} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5">
              Weight ({unit === "metric" ? "kg" : "lbs"})
            </label>
            <input
              type="number"
              required
              step="any"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder={unit === "metric" ? "e.g. 70" : "e.g. 154"}
              className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm focus:border-emerald-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1.5">
              Height ({unit === "metric" ? "cm" : "in"})
            </label>
            <input
              type="number"
              required
              step="any"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              placeholder={unit === "metric" ? "e.g. 175" : "e.g. 68"}
              className="w-full rounded-xl border border-gray-200 px-3 py-2.5 text-sm focus:border-emerald-400 focus:outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 py-2.5 text-xs font-bold text-white shadow-lg shadow-emerald-500/20 hover:from-emerald-600 hover:to-teal-700 transition-all"
        >
          Calculate Metabolic Index
        </button>
      </form>

      {result && (
        <div className="mt-5 p-4 rounded-2xl bg-gray-50/70 border border-gray-100 transition-all animate-fadeIn">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-500">Your Calculated BMI</span>
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full bg-gradient-to-r ${result.color}`}>
              {result.category}
            </span>
          </div>
          <div className="text-3xl font-extrabold text-gray-800 tracking-tight mb-2">
            {result.bmi} <span className="text-xs font-semibold text-gray-400">kg/m²</span>
          </div>
          <p className="text-xs text-gray-600 leading-relaxed">{result.message}</p>
        </div>
      )}
    </div>
  );
}

export function RecipesCatalog() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeRecipe, setActiveRecipe] = useState<Recipe | null>(null);

  const categories = ["All", "High Protein", "Breakfast", "Immunity", "Vegan"];

  const filtered = WELLNESS_RECIPES.filter(r => {
    if (selectedCategory === "All") return true;
    return r.category.toLowerCase().includes(selectedCategory.toLowerCase());
  });

  return (
    <div className="rounded-3xl bg-white border border-gray-100 p-6 shadow-xl shadow-gray-50/50" id="recipes-catalog">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div>
          <div className="flex items-center gap-2 text-emerald-600 mb-1">
            <Apple className="h-4 w-4" />
            <span className="text-xs font-bold uppercase tracking-wider">Premium Clinic Recipes</span>
          </div>
          <h3 className="font-extrabold text-gray-800 text-2xl tracking-tight">Healthy Culinary Pharmacy</h3>
          <p className="text-xs text-gray-500">Science-backed organic meals crafted for cellular vitality</p>
        </div>

        {/* Categories toggler */}
        <div className="flex flex-wrap gap-1.5">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${selectedCategory === cat ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/10" : "bg-gray-50 text-gray-500 hover:text-gray-800 hover:bg-gray-100"}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map(recipe => (
          <div 
            key={recipe.id}
            onClick={() => setActiveRecipe(recipe)}
            className="group cursor-pointer rounded-2xl border border-gray-100 bg-gray-50/50 p-4 hover:bg-white hover:shadow-lg hover:border-emerald-500/20 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  {recipe.category}
                </span>
                <span className="text-xs text-gray-400 font-medium flex items-center gap-1">
                  <Clock className="h-3 w-3" /> {recipe.time}
                </span>
              </div>
              <h4 className="font-bold text-gray-800 text-base group-hover:text-emerald-600 transition-colors mb-2">
                {recipe.title}
              </h4>
              
              {/* Macros Row */}
              <div className="flex items-center gap-4 text-xs font-semibold text-gray-500 mb-4 bg-white/60 py-1.5 px-3 rounded-xl border border-gray-100">
                <span className="flex items-center gap-1 text-orange-600"><Flame className="h-3.5 w-3.5" /> {recipe.calories} kcal</span>
                <span>•</span>
                <span>Protein: <strong className="text-gray-700">{recipe.protein}g</strong></span>
                <span>•</span>
                <span>Carbs: <strong className="text-gray-700">{recipe.carbs}g</strong></span>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs font-bold text-emerald-600 pt-2 border-t border-dashed border-gray-100">
              <span>View Recipe Steps</span>
              <ChevronRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>

      {/* Recipe details Modal */}
      {activeRecipe && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 backdrop-blur-sm p-4 animate-fadeIn" onClick={() => setActiveRecipe(null)}>
          <div 
            className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden animate-scaleIn max-h-[90vh] flex flex-col"
            onClick={e => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-emerald-50 to-teal-50/50 flex justify-between items-start">
              <div>
                <span className="text-[10px] font-bold text-emerald-600 bg-white border border-emerald-100 px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                  {activeRecipe.category}
                </span>
                <h3 className="font-extrabold text-gray-800 text-2xl mt-2 tracking-tight">{activeRecipe.title}</h3>
                <div className="flex items-center gap-4 mt-3 text-xs font-semibold text-gray-500">
                  <span className="flex items-center gap-1 text-orange-600 font-bold"><Flame className="h-4 w-4" /> {activeRecipe.calories} kcal</span>
                  <span>|</span>
                  <span>Protein: <strong className="text-gray-700">{activeRecipe.protein}g</strong></span>
                  <span>|</span>
                  <span>Carbs: <strong className="text-gray-700">{activeRecipe.carbs}g</strong></span>
                  <span>|</span>
                  <span>Fats: <strong className="text-gray-700">{activeRecipe.fats}g</strong></span>
                </div>
              </div>
              <button 
                onClick={() => setActiveRecipe(null)}
                className="h-8 w-8 rounded-full bg-white flex items-center justify-center border border-gray-100 text-gray-400 hover:text-gray-600 hover:shadow-sm"
              >
                ✕
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 text-sm text-gray-700">
              <div>
                <h4 className="font-bold text-gray-800 text-sm uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span> Ingredients Required
                </h4>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {activeRecipe.ingredients.map((ing, i) => (
                    <li key={i} className="flex items-start gap-2 bg-gray-50 px-3 py-2 rounded-xl border border-gray-100 text-xs font-medium text-gray-600">
                      <Check className="h-4 w-4 text-emerald-500 shrink-0" />
                      <span>{ing}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-gray-800 text-sm uppercase tracking-wider mb-3 flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span> Preparation Sequence
                </h4>
                <ol className="space-y-3">
                  {activeRecipe.instructions.map((step, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[10px] font-bold text-emerald-700 mt-0.5">
                        {i + 1}
                      </span>
                      <p className="text-xs text-gray-600 leading-relaxed font-medium">{step}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end">
              <button 
                onClick={() => setActiveRecipe(null)}
                className="px-5 py-2 rounded-xl bg-gray-800 text-xs font-bold text-white hover:bg-gray-700 transition-all"
              >
                Close Window
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function ArticlesBlog() {
  const [activeArticle, setActiveArticle] = useState<BlogPost | null>(null);

  return (
    <div className="rounded-3xl bg-white border border-gray-100 p-6 shadow-xl shadow-gray-50/50" id="articles-blog">
      <div className="mb-6">
        <div className="flex items-center gap-2 text-indigo-600 mb-1">
          <BookOpen className="h-4 w-4" />
          <span className="text-xs font-bold uppercase tracking-wider">Clinical Nutrition Insights</span>
        </div>
        <h3 className="font-extrabold text-gray-800 text-2xl tracking-tight">The Metabolic Library</h3>
        <p className="text-xs text-gray-500">Explore peer-reviewed metabolic science and behavioral nutritional theories</p>
      </div>

      <div className="space-y-4">
        {WELLNESS_BLOGS.map(blog => (
          <div 
            key={blog.id}
            onClick={() => setActiveArticle(blog)}
            className="group cursor-pointer p-4 rounded-2xl border border-gray-50 hover:border-indigo-100 hover:bg-indigo-50/10 transition-all flex flex-col md:flex-row gap-4 items-start"
          >
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-1.5">
                <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md uppercase tracking-wider">
                  {blog.category}
                </span>
                <span className="text-xs text-gray-400 font-medium">{blog.readTime}</span>
              </div>
              <h4 className="font-bold text-gray-800 text-base group-hover:text-indigo-600 transition-colors mb-1.5">
                {blog.title}
              </h4>
              <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">
                {blog.summary}
              </p>
            </div>
            <div className="self-end md:self-center">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 group-hover:bg-indigo-100 transition-colors">
                <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 backdrop-blur-sm p-4 animate-fadeIn" onClick={() => setActiveArticle(null)}>
          <div 
            className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden animate-scaleIn max-h-[85vh] flex flex-col"
            onClick={e => e.stopPropagation()}
          >
            <div className="p-6 border-b border-gray-100 bg-gradient-to-r from-indigo-50/50 to-purple-50/50 flex justify-between items-start">
              <div>
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-bold text-indigo-600 bg-white border border-indigo-100 px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
                    {activeArticle.category}
                  </span>
                  <span className="text-xs text-gray-400 font-medium">{activeArticle.readTime}</span>
                </div>
                <h3 className="font-extrabold text-gray-800 text-xl md:text-2xl mt-2 tracking-tight leading-snug">{activeArticle.title}</h3>
              </div>
              <button 
                onClick={() => setActiveArticle(null)}
                className="h-8 w-8 rounded-full bg-white flex items-center justify-center border border-gray-100 text-gray-400 hover:text-gray-600 hover:shadow-sm"
              >
                ✕
              </button>
            </div>

            <div className="p-6 overflow-y-auto flex-1 text-sm text-gray-600 space-y-4">
              <p className="italic font-medium text-gray-700 border-l-4 border-indigo-500 pl-4 py-1 text-xs md:text-sm bg-indigo-50/20 rounded-r-xl">
                {activeArticle.summary}
              </p>
              <div className="whitespace-pre-line leading-relaxed text-xs md:text-sm pt-2">
                {activeArticle.content}
              </div>
            </div>

            <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
              <span className="text-xs text-gray-400 font-semibold">NutriCheck Clinical Review Board</span>
              <button 
                onClick={() => setActiveArticle(null)}
                className="px-5 py-2 rounded-xl bg-gray-800 text-xs font-bold text-white hover:bg-gray-700 transition-all"
              >
                Close Article
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function WaterReminderWidget() {
  const [waterCups, setWaterCups] = useState<number>(0);
  const [remindersActive, setRemindersActive] = useState<boolean>(true);
  const [notifMessage, setNotifMessage] = useState<string | null>(null);

  const addCup = () => {
    setWaterCups(prev => {
      const next = prev + 1;
      if (next === 4) triggerNotif("Great start! You've logged 1 Liter.");
      if (next === 8) triggerNotif("Excellent work! You've hit 2 Liters today.");
      if (next === 12) triggerNotif("Incredible hydration! Daily optimal quota reached.");
      return next;
    });
  };

  const triggerNotif = (msg: string) => {
    setNotifMessage(msg);
    setTimeout(() => setNotifMessage(null), 4000);
  };

  const toggleReminders = () => {
    setRemindersActive(!remindersActive);
    triggerNotif(remindersActive ? "Hourly hydration alerts disabled" : "Hourly hydration alerts enabled");
  };

  const totalMilliliters = waterCups * 250;
  const percentage = Math.min(100, Math.round((totalMilliliters / 3000) * 100));

  return (
    <div className="rounded-3xl bg-white border border-gray-100 p-6 shadow-xl shadow-gray-50/50 relative overflow-hidden" id="water-reminder-widget">
      {/* Background soft blue splash */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-sky-100 rounded-full blur-3xl opacity-60"></div>
      
      <div className="flex items-center justify-between mb-5 relative z-10">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sky-50 text-sky-600">
            <Droplets className="h-5 w-5 animate-pulse" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-800 text-lg">Daily Water Hydro-Track</h3>
            <p className="text-xs text-gray-500">Monitor and reach your 3L optimal cell quota</p>
          </div>
        </div>

        <button 
          onClick={toggleReminders}
          className={`h-8 w-8 rounded-xl border flex items-center justify-center transition-all ${remindersActive ? "bg-sky-50 border-sky-200 text-sky-600 shadow-sm" : "bg-gray-50 border-gray-200 text-gray-400 hover:text-gray-600"}`}
          title={remindersActive ? "Mute reminders" : "Unmute reminders"}
        >
          <Bell className={`h-4 w-4 ${remindersActive ? "animate-bounce" : ""}`} />
        </button>
      </div>

      {notifMessage && (
        <div className="p-3 mb-4 rounded-xl bg-sky-50 border border-sky-100 text-xs font-semibold text-sky-800 flex items-center gap-2 animate-fadeIn">
          <Sparkles className="h-4 w-4 text-sky-500 shrink-0" />
          <span>{notifMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-5 gap-6 items-center">
        {/* Dynamic Water Glass Representation */}
        <div className="col-span-2 flex flex-col items-center justify-center">
          <div className="relative w-20 h-28 border-x-4 border-b-4 border-gray-200/80 rounded-b-2xl overflow-hidden bg-gray-50/40 shadow-inner flex items-end">
            {/* Water Fill Level */}
            <div 
              style={{ height: `${percentage}%` }}
              className="w-full bg-gradient-to-t from-sky-500 via-sky-400 to-cyan-300 transition-all duration-700 ease-out relative"
            >
              {/* Floating waves effect inside the water */}
              <div className="absolute top-0 inset-x-0 h-1.5 bg-white/20 animate-pulse"></div>
            </div>
            
            {/* Overlay percentage text */}
            <div className="absolute inset-0 flex items-center justify-center flex-col">
              <span className="text-base font-extrabold text-gray-800 leading-none">{percentage}%</span>
              <span className="text-[9px] font-bold text-gray-500 mt-1">Logged</span>
            </div>
          </div>
          <span className="text-[10px] font-bold text-gray-400 mt-3 uppercase tracking-wider">3000ml Target</span>
        </div>

        {/* Counters & Quick Adder */}
        <div className="col-span-3 space-y-3">
          <div className="bg-gray-50 rounded-2xl p-3 border border-gray-100">
            <div className="text-xs text-gray-500 font-semibold mb-0.5">Hydration Logged</div>
            <div className="text-2xl font-black text-gray-800 tracking-tight">
              {totalMilliliters} <span className="text-xs font-semibold text-gray-400">ml</span>
            </div>
            <div className="text-[10px] text-gray-400 font-medium mt-1">
              {waterCups} of 12 required cups consumed
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={addCup}
              className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-cyan-500 text-xs font-bold text-white shadow-md shadow-sky-500/10 hover:from-sky-600 hover:to-cyan-600 transition-all flex items-center justify-center gap-1"
            >
              <Plus className="h-4 w-4" /> Log 250ml Cup
            </button>
            <button
              onClick={() => setWaterCups(0)}
              className="py-2.5 px-3 rounded-xl border border-gray-200 text-xs font-bold text-gray-500 hover:text-gray-800 hover:bg-gray-50"
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProgressWeightTracker() {
  const [weightLogs, setWeightLogs] = useState([
    { day: "Mon", Weight: 72.4, Calories: 1850 },
    { day: "Tue", Weight: 72.1, Calories: 1950 },
    { day: "Wed", Weight: 71.9, Calories: 1800 },
    { day: "Thu", Weight: 71.8, Calories: 2100 },
    { day: "Fri", Weight: 71.5, Calories: 1750 },
    { day: "Sat", Weight: 71.3, Calories: 1900 },
    { day: "Sun", Weight: 71.0, Calories: 1820 },
  ]);

  const [inputWeight, setInputWeight] = useState("");
  const [inputCalories, setInputCalories] = useState("");
  const [currentDayIndex, setCurrentDayIndex] = useState(0);

  const addLog = (e: React.FormEvent) => {
    e.preventDefault();
    const w = parseFloat(inputWeight);
    const c = parseInt(inputCalories);
    if (!w || !c) return;

    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const dayName = days[currentDayIndex % 7];

    setWeightLogs(prev => {
      const next = [...prev];
      // Append or replace
      next.push({ day: dayName + " (Next)", Weight: w, Calories: c });
      if (next.length > 7) {
        next.shift();
      }
      return next;
    });

    setCurrentDayIndex(prev => prev + 1);
    setInputWeight("");
    setInputCalories("");
  };

  return (
    <div className="rounded-3xl bg-white border border-gray-100 p-6 shadow-xl shadow-gray-50/50" id="weight-progress-tracker">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
            <TrendingUp className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-800 text-lg">Weight & Calorie Tracker</h3>
            <p className="text-xs text-gray-500">Track calorie compliance against physical mass fluctuations</p>
          </div>
        </div>

        {/* Quick Log Form */}
        <form onSubmit={addLog} className="flex flex-wrap gap-2 items-end">
          <div className="w-24">
            <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Weight (kg)</label>
            <input
              type="number"
              required
              step="any"
              value={inputWeight}
              onChange={(e) => setInputWeight(e.target.value)}
              placeholder="e.g. 71.2"
              className="w-full text-xs border border-gray-200 rounded-xl py-1.5 px-2.5 focus:border-emerald-400 focus:outline-none"
            />
          </div>
          <div className="w-24">
            <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Calories</label>
            <input
              type="number"
              required
              value={inputCalories}
              onChange={(e) => setInputCalories(e.target.value)}
              placeholder="e.g. 1800"
              className="w-full text-xs border border-gray-200 rounded-xl py-1.5 px-2.5 focus:border-emerald-400 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="px-3.5 py-1.5 rounded-xl bg-emerald-500 text-white font-bold text-xs hover:bg-emerald-600 transition-all shadow-sm"
          >
            Add Log
          </button>
        </form>
      </div>

      {/* Embedded dual area chart using Recharts */}
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={weightLogs} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="weightGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="calGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
            <XAxis dataKey="day" stroke="#9ca3af" fontSize={10} tickLine={false} />
            <YAxis yAxisId="left" stroke="#10b981" fontSize={10} domain={['auto', 'auto']} tickLine={false} />
            <YAxis yAxisId="right" orientation="right" stroke="#0ea5e9" fontSize={10} tickLine={false} />
            <Tooltip contentStyle={{ background: "rgba(255, 255, 255, 0.95)", border: "1px solid #e5e7eb", borderRadius: "12px", fontSize: "11px" }} />
            <Area yAxisId="left" type="monotone" dataKey="Weight" stroke="#10b981" strokeWidth={2.5} fillOpacity={1} fill="url(#weightGrad)" />
            <Area yAxisId="right" type="monotone" dataKey="Calories" stroke="#0ea5e9" strokeWidth={2} fillOpacity={1} fill="url(#calGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="flex justify-around items-center gap-4 bg-gray-50/50 p-3 rounded-2xl border border-gray-100 mt-4 text-xs font-semibold">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
          <span className="text-gray-500">Weight Trend Line (kg)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-sky-500"></span>
          <span className="text-gray-500">Daily Calorie Intake (kcal)</span>
        </div>
      </div>
    </div>
  );
}
