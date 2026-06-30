import React, { useState, useRef, useEffect } from "react";
import { 
  Heart, 
  Activity, 
  Apple, 
  Flame, 
  Droplets, 
  Check, 
  AlertTriangle, 
  Sparkles, 
  MessageSquare, 
  Printer, 
  Send, 
  TrendingDown, 
  ChevronRight, 
  RotateCcw,
  BadgeAlert,
  ArrowUpRight,
  Sparkle
} from "lucide-react";
import { AssessmentResult, ChatMessage, AssessmentAnswers } from "../types";

interface ResultDashboardProps {
  result: AssessmentResult;
  answers: AssessmentAnswers;
  onReset: () => void;
}

export function ResultDashboard({ result, answers, onReset }: ResultDashboardProps) {
  const [chatInput, setChatInput] = useState("");
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [completedGoals, setCompletedGoals] = useState<string[]>([]);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  // Initialize chatbot greeting
  useEffect(() => {
    setChatHistory([
      {
        id: "greet",
        role: "model",
        text: `Hello ${answers.name || "Healthy Friend"}! I am your clinical AI Health Coach. I have analyzed your metabolic profile, physical activity thresholds, and medical goals. \n\nI am fully loaded with your nutrition plan! Ask me anything—such as how to tweak your ${answers.cuisine} recipes, hit your target of ${result.calories.proteinGrams}g of protein, or manage your ${answers.symptoms.join(", ") || "health goals"}.`,
        timestamp: new Date()
      }
    ]);
  }, [answers, result]);

  // Handle chatbot messaging
  const sendChatMessage = async (msgText: string) => {
    if (!msgText.trim()) return;

    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      role: "user",
      text: msgText,
      timestamp: new Date()
    };

    setChatHistory(prev => [...prev, userMsg]);
    setChatInput("");
    setIsChatLoading(true);

    // Scroll to bottom
    setTimeout(() => {
      chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 100);

    try {
      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: msgText,
          history: chatHistory.map(h => ({ role: h.role, text: h.text })),
          userProfile: {
            name: answers.name,
            goals: answers.goals,
            dietType: answers.dietType,
            cuisine: answers.cuisine,
            medical: answers.medical,
            bmi: result.bmi,
            calories: result.calories
          }
        })
      });

      const data = await response.json();
      if (data.success) {
        setChatHistory(prev => [...prev, {
          id: Math.random().toString(),
          role: "model",
          text: data.text,
          timestamp: new Date()
        }]);
      } else {
        throw new Error(data.message);
      }
    } catch (err: any) {
      setChatHistory(prev => [...prev, {
        id: Math.random().toString(),
        role: "model",
        text: `My apologies! I experienced a connection lag. However, based on your lifestyle, I strongly recommend focusing on ${result.weeklyGoals[0] || "your hydration goals"} and staying within your ${result.calories.weightLoss} kcal daily target.`,
        timestamp: new Date()
      }]);
    } finally {
      setIsChatLoading(false);
      setTimeout(() => {
        chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  };

  const handleSuggestedQuestion = (q: string) => {
    sendChatMessage(q);
  };

  const toggleGoalCompletion = (goal: string) => {
    setCompletedGoals(prev => {
      const current = [...prev];
      const index = current.indexOf(goal);
      if (index > -1) current.splice(index, 1);
      else current.push(goal);
      return current;
    });
  };

  const handlePrint = () => {
    window.print();
  };

  // Score description colors
  const getScoreColor = (score: number) => {
    if (score >= 80) return { bg: "bg-emerald-50 text-emerald-800", stroke: "stroke-emerald-500", text: "Excellent" };
    if (score >= 65) return { bg: "bg-amber-50 text-amber-800", stroke: "stroke-amber-500", text: "Good" };
    return { bg: "bg-rose-50 text-rose-800", stroke: "stroke-rose-500", text: "Needs Focus" };
  };

  const scoreMeta = getScoreColor(result.nutritionScore);

  return (
    <div className="space-y-8 max-w-5xl mx-auto" id="result-dashboard">
      
      {/* HEADER CONTROLS */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-white/60 p-5 rounded-3xl border border-emerald-500/10 backdrop-blur-md shadow-sm no-print">
        <div>
          <span className="text-[10px] font-extrabold text-emerald-600 bg-emerald-50 px-3 py-1 rounded-full uppercase tracking-wider">
            Assessment Complete
          </span>
          <h2 className="text-xl md:text-2xl font-black text-gray-800 tracking-tight mt-1">
            Clinical Health & Nutrition Report
          </h2>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={handlePrint}
            className="px-4 py-2.5 rounded-2xl border border-gray-200 text-xs font-bold text-gray-600 hover:text-gray-800 hover:bg-gray-50 transition-all flex items-center gap-1.5 shadow-sm"
          >
            <Printer className="h-4 w-4" /> Print / Save PDF
          </button>
          <button
            onClick={onReset}
            className="px-4 py-2.5 rounded-2xl bg-gray-800 text-xs font-bold text-white hover:bg-gray-700 transition-all flex items-center gap-1.5 shadow-sm"
          >
            <RotateCcw className="h-4 w-4" /> Retake Test
          </button>
        </div>
      </div>

      {/* PRIMARY METRICS GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* NUTRITION SCORE CARD */}
        <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-xl shadow-gray-50/50 flex flex-col items-center justify-center text-center relative overflow-hidden">
          {/* Subtle halo */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-full blur-2xl opacity-50"></div>
          
          <h3 className="text-xs font-extrabold text-gray-400 uppercase tracking-wider mb-4">Nutrition Score</h3>
          
          {/* Circular progress SVG */}
          <div className="relative h-32 w-32 mb-4">
            <svg className="h-full w-full transform -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="40" fill="transparent" stroke="#f3f4f6" strokeWidth="8" />
              <circle 
                cx="50" 
                cy="50" 
                r="40" 
                fill="transparent" 
                className={`${scoreMeta.stroke} transition-all duration-1000 ease-out`} 
                strokeWidth="8" 
                strokeDasharray={2 * Math.PI * 40}
                strokeDashoffset={2 * Math.PI * 40 * (1 - result.nutritionScore / 100)}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-black text-gray-800 leading-none">{result.nutritionScore}</span>
              <span className="text-[10px] font-bold text-gray-400 uppercase mt-0.5">out of 100</span>
            </div>
          </div>

          <div className={`px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider ${scoreMeta.bg}`}>
            {scoreMeta.text} Profile
          </div>
          <p className="text-[11px] text-gray-500 mt-3 max-w-[200px]">
            Weighted metabolic index scoring diet balance, hydration ratios, sleep, and physical markers.
          </p>
        </div>

        {/* BMI CARD */}
        <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-xl shadow-gray-50/50 relative overflow-hidden flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 mb-4">
              <h3 className="text-xs font-extrabold text-gray-400 uppercase tracking-wider">Body Mass Index (BMI)</h3>
              <span className={`text-[10px] font-black px-2.5 py-1 rounded-full uppercase tracking-wider ${
                result.bmi.category === "Healthy" ? "bg-emerald-50 text-emerald-700" :
                result.bmi.category === "Underweight" ? "bg-amber-50 text-amber-700" : "bg-rose-50 text-rose-700"
              }`}>
                {result.bmi.category}
              </span>
            </div>

            <div className="text-4xl font-black text-gray-800 mb-1">
              {result.bmi.value} <span className="text-xs font-semibold text-gray-400">kg/m²</span>
            </div>
            
            {/* Range bar visual indicator */}
            <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden flex my-3.5">
              <div className="h-full bg-amber-400 w-[18%]" title="Underweight (< 18.5)"></div>
              <div className="h-full bg-emerald-500 w-[32%]" title="Healthy (18.5 - 24.9)"></div>
              <div className="h-full bg-orange-400 w-[20%]" title="Overweight (25 - 29.9)"></div>
              <div className="h-full bg-red-500 w-[30%]" title="Obese (>= 30)"></div>
            </div>

            <p className="text-xs text-gray-600 leading-relaxed font-medium">
              {result.bmi.description}
            </p>
          </div>

          <div className="text-[10px] text-gray-400 font-bold border-t border-dashed border-gray-100 pt-3 mt-3">
            Target range: 18.5 – 24.9 kg/m²
          </div>
        </div>

        {/* CALORIE OVERVIEW CARD */}
        <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-xl shadow-gray-50/50 relative overflow-hidden flex flex-col justify-between">
          <div>
            <h3 className="text-xs font-extrabold text-gray-400 uppercase tracking-wider mb-4">Daily Caloric Targets</h3>
            
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-gray-50 pb-2">
                <span className="text-xs font-semibold text-gray-500">Weight Loss Goal</span>
                <span className="text-sm font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-lg">
                  {result.calories.weightLoss} kcal
                </span>
              </div>
              <div className="flex items-center justify-between border-b border-gray-50 pb-2">
                <span className="text-xs font-semibold text-gray-500">Maintenance Limit</span>
                <span className="text-sm font-bold text-gray-700 bg-gray-50 px-2 py-0.5 rounded-lg">
                  {result.calories.maintenance} kcal
                </span>
              </div>
              <div className="flex items-center justify-between pb-1">
                <span className="text-xs font-semibold text-gray-500">Weight Gain Capacity</span>
                <span className="text-sm font-bold text-sky-600 bg-sky-50 px-2 py-0.5 rounded-lg">
                  {result.calories.weightGain} kcal
                </span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-r from-emerald-50 to-teal-50/50 p-2.5 rounded-2xl border border-emerald-500/10 flex items-center gap-2 mt-3 text-[10px] font-bold text-emerald-800">
            <Flame className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
            <span>Calorie calculations structured on Harris-Benedict formulas</span>
          </div>
        </div>

      </div>

      {/* CLINICAL SUMMARY & MACRO BREAKDOWN */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        
        {/* MACRONUTRIENT BARS */}
        <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-xl shadow-gray-50/50 lg:col-span-2 space-y-4">
          <h3 className="font-extrabold text-gray-800 text-lg tracking-tight mb-2 flex items-center gap-2">
            <Apple className="h-5 w-5 text-emerald-500" /> Optimal Macro Splits
          </h3>

          <div className="space-y-3.5">
            {/* Protein */}
            <div>
              <div className="flex justify-between text-xs font-bold text-gray-700 mb-1.5">
                <span>Protein Goal</span>
                <span className="text-emerald-600">{result.calories.proteinGrams}g</span>
              </div>
              <div className="h-2.5 w-full bg-gray-50 rounded-full overflow-hidden border border-gray-100">
                <div className="h-full bg-emerald-500 rounded-full" style={{ width: "35%" }}></div>
              </div>
              <span className="text-[10px] font-semibold text-gray-400">Targeting 1.2 to 1.6g per body kg</span>
            </div>

            {/* Carbs */}
            <div>
              <div className="flex justify-between text-xs font-bold text-gray-700 mb-1.5">
                <span>Healthy Carbohydrates</span>
                <span className="text-sky-600">{result.calories.carbsGrams}g</span>
              </div>
              <div className="h-2.5 w-full bg-gray-50 rounded-full overflow-hidden border border-gray-100">
                <div className="h-full bg-sky-500 rounded-full" style={{ width: "45%" }}></div>
              </div>
              <span className="text-[10px] font-semibold text-gray-400">Complex fibers and slow-release starch</span>
            </div>

            {/* Fats */}
            <div>
              <div className="flex justify-between text-xs font-bold text-gray-700 mb-1.5">
                <span>Essential Lipids & Fats</span>
                <span className="text-orange-600">{result.calories.fatsGrams}g</span>
              </div>
              <div className="h-2.5 w-full bg-gray-50 rounded-full overflow-hidden border border-gray-100">
                <div className="h-full bg-orange-500 rounded-full" style={{ width: "20%" }}></div>
              </div>
              <span className="text-[10px] font-semibold text-gray-400">Cold-pressed plant fats and seeds</span>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-gray-100">
              <div className="bg-gray-50 p-2 rounded-xl border border-gray-100 text-center">
                <div className="text-[9px] font-extrabold text-gray-400 uppercase">Fiber Target</div>
                <div className="text-base font-black text-gray-700">{result.calories.fiberGrams}g</div>
              </div>
              <div className="bg-gray-50 p-2 rounded-xl border border-gray-100 text-center">
                <div className="text-[9px] font-extrabold text-gray-400 uppercase">Water Ratio</div>
                <div className="text-base font-black text-gray-700">{result.calories.waterLiters}L</div>
              </div>
            </div>
          </div>
        </div>

        {/* CLINICAL HEALTH SUMMARY */}
        <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-xl shadow-gray-50/50 lg:col-span-3 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                <Sparkles className="h-4.5 w-4.5 fill-emerald-500" />
              </div>
              <h3 className="font-extrabold text-gray-800 text-lg tracking-tight">AI Diagnostic Summary</h3>
            </div>
            
            <p className="text-xs md:text-sm text-gray-600 leading-relaxed font-medium whitespace-pre-line">
              {result.summary}
            </p>
          </div>

          <div className="mt-4 p-4 rounded-2xl bg-amber-50 border border-amber-500/10 text-amber-800 text-[11px] leading-relaxed relative">
            <span className="font-black text-xs block mb-1 uppercase tracking-wider">⚠️ Crucial Medical Disclaimer</span>
            These insights are generated by AI based on the information you provided. They are intended for educational and wellness purposes only and do not constitute medical advice, diagnosis, or treatment. Please consult a qualified healthcare professional before making significant dietary or medical decisions.
          </div>
        </div>

      </div>

      {/* METABOLIC / LIFESTYLE RISKS */}
      <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-xl shadow-gray-50/50" id="health-risks">
        <h3 className="font-extrabold text-gray-800 text-lg tracking-tight mb-4 flex items-center gap-2">
          <BadgeAlert className="h-5 w-5 text-gray-700" /> Metabolic & Lifestyle Vulnerability Points
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {result.issues.map((issue, idx) => (
            <div 
              key={idx}
              className={`p-4 rounded-2xl border flex flex-col justify-between ${
                issue.severity === "high" ? "bg-rose-50/50 border-rose-100 text-rose-900" :
                issue.severity === "medium" ? "bg-amber-50/50 border-amber-100 text-amber-900" :
                "bg-sky-50/50 border-sky-100 text-sky-900"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white border shadow-sm">
                    {issue.category}
                  </span>
                  <span className={`text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${
                    issue.severity === "high" ? "bg-rose-100 text-rose-700" :
                    issue.severity === "medium" ? "bg-amber-100 text-amber-700" : "bg-sky-100 text-sky-700"
                  }`}>
                    {issue.severity} priority
                  </span>
                </div>
                <h4 className="font-bold text-gray-800 text-sm mb-1">{issue.title}</h4>
                <p className="text-xs text-gray-600 leading-relaxed font-medium">{issue.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* PERSONALIZED DIET CHART (MEAL PLAN) */}
      <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-xl shadow-gray-50/50" id="personalized-diet-chart">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-gray-100">
          <div>
            <div className="flex items-center gap-2 text-emerald-600 mb-1">
              <Apple className="h-4 w-4" />
              <span className="text-xs font-bold uppercase tracking-wider">Clinical Dietetics</span>
            </div>
            <h3 className="font-extrabold text-gray-800 text-xl md:text-2xl tracking-tight">Your Custom Daily Meal Layout</h3>
            <p className="text-xs text-gray-500">Optimized for a {answers.dietType} diet featuring {answers.cuisine} cuisine options</p>
          </div>

          <div className="flex flex-wrap gap-2 text-xs font-bold text-gray-500 bg-gray-50 p-1.5 rounded-2xl border border-gray-100">
            <span className="px-3 py-1 bg-white text-emerald-700 rounded-xl shadow-sm">{answers.dietType}</span>
            <span className="px-3 py-1">{answers.cuisine}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-7 gap-4">
          {[
            { label: "Morning Wakeup", icon: "🌅", time: "07:00 AM", meal: result.dietChart.morning },
            { label: "Vital Breakfast", icon: "🥞", time: answers.breakfastTiming || "08:30 AM", meal: result.dietChart.breakfast },
            { label: "Mid-Morning Refresh", icon: "🍇", time: "11:00 AM", meal: result.dietChart.midMorning },
            { label: "Balanced Lunch", icon: "🍱", time: answers.lunchTiming || "01:30 PM", meal: result.dietChart.lunch },
            { label: "Evening Fuel", icon: "☕", time: "05:00 PM", meal: result.dietChart.eveningSnack },
            { label: "Restorative Dinner", icon: "🥗", time: answers.dinnerTiming || "08:15 PM", meal: result.dietChart.dinner },
            { label: "Before Sleep", icon: "🥛", time: "10:00 PM", meal: result.dietChart.beforeBed },
          ].map((item, idx) => (
            <div key={idx} className="bg-gray-50/50 rounded-2xl border border-gray-100 p-4 flex flex-col justify-between hover:bg-white hover:shadow-md hover:border-emerald-500/10 transition-all">
              <div>
                <div className="flex items-center gap-1 text-xs font-bold text-gray-400 mb-2">
                  <span>{item.icon}</span>
                  <span className="text-[10px] uppercase tracking-wider">{item.label}</span>
                </div>
                <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full block w-max mb-3">{item.time}</span>
                <p className="text-xs text-gray-700 font-bold leading-relaxed">{item.meal}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FOOD RECS: EAT MORE VS LIMIT */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* EAT MORE */}
        <div className="bg-emerald-50/20 border border-emerald-500/10 rounded-3xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">🌱</span>
            <div>
              <h3 className="font-extrabold text-emerald-900 text-lg">Nutrient-Dense Foods to Emphasize</h3>
              <p className="text-[11px] text-emerald-600 font-semibold">Integrate these raw items to optimize biochemical values</p>
            </div>
          </div>

          <div className="space-y-3.5">
            {result.foodsToEatMore.map((item, i) => (
              <div key={i} className="bg-white/80 backdrop-blur-sm border border-emerald-500/5 p-3.5 rounded-2xl flex items-start gap-3 shadow-sm">
                <div className="flex h-6 w-6 rounded-full bg-emerald-100 text-emerald-700 shrink-0 items-center justify-center text-xs font-bold mt-0.5">
                  ✓
                </div>
                <div>
                  <h4 className="font-extrabold text-gray-800 text-sm">{item.food}</h4>
                  <p className="text-xs text-gray-500 font-medium leading-relaxed mt-0.5">{item.reason}</p>
                  {item.benefit && <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md mt-1.5 block w-max">{item.benefit}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* LIMIT */}
        <div className="bg-rose-50/20 border border-rose-500/10 rounded-3xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-2xl">🚫</span>
            <div>
              <h3 className="font-extrabold text-rose-900 text-lg">Inflammatory Items to Restrict</h3>
              <p className="text-[11px] text-rose-600 font-semibold">Limit these food groups to alleviate metabolic overload</p>
            </div>
          </div>

          <div className="space-y-3.5">
            {result.foodsToLimit.map((item, i) => (
              <div key={i} className="bg-white/80 backdrop-blur-sm border border-rose-500/5 p-3.5 rounded-2xl flex items-start gap-3 shadow-sm">
                <div className="flex h-6 w-6 rounded-full bg-rose-100 text-rose-700 shrink-0 items-center justify-center text-xs font-bold mt-0.5">
                  ✕
                </div>
                <div>
                  <h4 className="font-extrabold text-gray-800 text-sm">{item.food}</h4>
                  <p className="text-xs text-gray-500 font-medium leading-relaxed mt-0.5">{item.reason}</p>
                  {item.alternative && (
                    <div className="text-[10px] font-semibold text-gray-600 mt-2 flex items-center gap-1">
                      <span className="text-emerald-600 font-bold uppercase">Exchange with:</span>
                      <strong className="text-emerald-700 bg-emerald-50/50 border border-emerald-100/50 px-1.5 py-0.5 rounded">{item.alternative}</strong>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* WEEKLY GOALS & AI HEALTH COACH CHATBOT */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        
        {/* WEEKLY GOALS */}
        <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-xl shadow-gray-50/50 lg:col-span-2 flex flex-col justify-between">
          <div>
            <h3 className="font-extrabold text-gray-800 text-lg tracking-tight mb-1 flex items-center gap-2">
              <Check className="h-5 w-5 text-emerald-500" /> Dynamic Weekly Targets
            </h3>
            <p className="text-xs text-gray-400 font-semibold mb-4 uppercase tracking-wider">Tick items off as you establish consistency</p>

            <div className="space-y-3">
              {result.weeklyGoals.map((goal, i) => {
                const isCompleted = completedGoals.includes(goal);
                return (
                  <button
                    key={i}
                    onClick={() => toggleGoalCompletion(goal)}
                    className={`w-full text-left p-3.5 rounded-2xl border text-xs font-bold transition-all flex items-center gap-3 ${
                      isCompleted ? "bg-emerald-50/40 border-emerald-300 text-emerald-900" : "bg-gray-50/50 border-gray-100 text-gray-600 hover:border-gray-200"
                    }`}
                  >
                    <span className={`h-5 w-5 shrink-0 rounded-md border flex items-center justify-center ${isCompleted ? "bg-emerald-500 border-emerald-600 text-white" : "border-gray-300 bg-white"}`}>
                      {isCompleted && <Check className="h-4 w-4" />}
                    </span>
                    <span className={isCompleted ? "line-through text-gray-400" : ""}>{goal}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 mt-5">
            <div className="flex justify-between items-center text-xs font-bold text-gray-600 mb-1.5">
              <span>Goal Progress</span>
              <span>{completedGoals.length} of {result.weeklyGoals.length} done</span>
            </div>
            <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                style={{ width: `${(completedGoals.length / result.weeklyGoals.length) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* CHATBOT */}
        <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-xl shadow-gray-50/50 lg:col-span-3 flex flex-col h-[520px] no-print">
          <div className="flex items-center justify-between pb-3 border-b border-gray-100 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 relative">
                <MessageSquare className="h-5 w-5" />
                <span className="absolute top-0 right-0 h-2.5 w-2.5 bg-emerald-500 border-2 border-white rounded-full animate-ping"></span>
              </div>
              <div>
                <h3 className="font-extrabold text-gray-800 text-sm">NutriCheck AI Health Coach</h3>
                <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-1">
                  <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full"></span> Online & Personalized
                </span>
              </div>
            </div>
          </div>

          {/* Messages Log */}
          <div className="flex-1 overflow-y-auto py-4 space-y-4 text-xs scrollbar-thin">
            {chatHistory.map((chat) => (
              <div key={chat.id} className={`flex ${chat.role === "user" ? "justify-end" : "justify-start"}`}>
                <div 
                  className={`max-w-[85%] rounded-2xl p-3.5 font-medium leading-relaxed whitespace-pre-line ${
                    chat.role === "user" 
                      ? "bg-emerald-500 text-white shadow-md shadow-emerald-500/10" 
                      : "bg-gray-100 text-gray-700"
                  }`}
                >
                  {chat.text}
                </div>
              </div>
            ))}
            
            {isChatLoading && (
              <div className="flex justify-start">
                <div className="bg-gray-100 text-gray-500 rounded-2xl p-3 flex items-center gap-2">
                  <span className="h-1.5 w-1.5 bg-gray-400 rounded-full animate-bounce"></span>
                  <span className="h-1.5 w-1.5 bg-gray-400 rounded-full animate-bounce delay-100"></span>
                  <span className="h-1.5 w-1.5 bg-gray-400 rounded-full animate-bounce delay-200"></span>
                  <span className="font-semibold text-[10px] text-gray-400 uppercase tracking-wider ml-1">AI Coach thinking...</span>
                </div>
              </div>
            )}
            <div ref={chatBottomRef} />
          </div>

          {/* Quick FAQ buttons */}
          <div className="flex flex-wrap gap-1.5 pb-3 border-t border-gray-100 pt-3 shrink-0">
            {[
              "Can I eat rice?", "Healthy snacks?", "Best breakfast?", "Can I lose belly fat?"
            ].map((q, i) => (
              <button
                key={i}
                onClick={() => handleSuggestedQuestion(q)}
                className="px-2.5 py-1 rounded-lg border border-gray-100 text-[10px] font-bold text-gray-500 hover:border-emerald-300 hover:text-emerald-700 hover:bg-emerald-50/25 transition-all"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <form 
            onSubmit={(e) => { e.preventDefault(); sendChatMessage(chatInput); }}
            className="flex gap-2 shrink-0 pt-2 border-t border-gray-50"
          >
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              placeholder="Ask me how to prepare specific local grains..."
              className="flex-1 rounded-xl border border-gray-200 px-3.5 py-2 text-xs focus:border-emerald-400 focus:outline-none"
            />
            <button
              type="submit"
              disabled={isChatLoading || !chatInput.trim()}
              className="h-9 w-9 rounded-xl bg-emerald-500 text-white flex items-center justify-center shadow-md shadow-emerald-500/15 hover:bg-emerald-600 transition-all disabled:opacity-50"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>

      </div>

    </div>
  );
}
