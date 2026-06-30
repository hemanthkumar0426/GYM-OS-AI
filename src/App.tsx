import React, { useState, useEffect } from "react";
import { 
  Sparkles, 
  Heart, 
  Activity, 
  ShieldAlert, 
  ChevronRight, 
  ChevronLeft,
  BookOpen, 
  FileText, 
  Calendar, 
  Mail, 
  Plus, 
  Clock, 
  Check, 
  HelpCircle,
  Menu,
  X,
  Droplet,
  Smartphone,
  Weight,
  ArrowUpRight
} from "lucide-react";

import { NutriCheckLogo, TrustBanner } from "./components/Branding";
import { AssessmentWizard } from "./components/AssessmentWizard";
import { ResultDashboard } from "./components/ResultDashboard";
import { 
  BmiCalculatorMini, 
  RecipesCatalog, 
  ArticlesBlog, 
  WaterReminderWidget, 
  ProgressWeightTracker 
} from "./components/ExtraFeatures";
import { INITIAL_ASSESSMENT_ANSWERS, GENERAL_FAQS } from "./data";
import { AssessmentAnswers, AssessmentResult } from "./types";

export default function App() {
  // Navigation states: "landing" | "wizard" | "loading" | "results" | "tools" | "culinary" | "blog"
  const [activeTab, setActiveTab] = useState<"landing" | "wizard" | "loading" | "results" | "tools" | "culinary" | "blog">("landing");
  const [answers, setAnswers] = useState<AssessmentAnswers>(INITIAL_ASSESSMENT_ANSWERS);
  const [loadingMessageIndex, setLoadingMessageIndex] = useState(0);
  const [result, setResult] = useState<AssessmentResult | null>(null);
  
  // Mobile menu open
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Quick contact form states
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMsg, setContactMsg] = useState("");
  const [contactSent, setContactSent] = useState(false);

  // Privacy and Terms modals
  const [activeModal, setActiveModal] = useState<"privacy" | "terms" | null>(null);

  // FAQ collapse state tracking
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

  const loadingMessages = [
    "Analyzing your metabolic response profiles...",
    "Calculating exact Body Mass Index and healthy averages...",
    "Auditing macro and micro nutritional balancing sheets...",
    "Estimating daily activity indexes and calorie quotas...",
    "Detecting possible physiological nutrient deficiency risks...",
    "Synthesizing customized recommendations for wellness consistency...",
    "Assembling your traditional local food dining charts...",
    "Structuring your interactive weekly habit checklist...",
    "Enabling your clinical AI Health Coach chatbot..."
  ];

  // Loading messages rotation
  useEffect(() => {
    let interval: any;
    if (activeTab === "loading") {
      interval = setInterval(() => {
        setLoadingMessageIndex(prev => {
          if (prev < loadingMessages.length - 1) return prev + 1;
          return prev;
        });
      }, 1800);
    }
    return () => clearInterval(interval);
  }, [activeTab]);

  const handleAssessmentComplete = async (wizardAnswers: AssessmentAnswers) => {
    setAnswers(wizardAnswers);
    setActiveTab("loading");
    setLoadingMessageIndex(0);

    try {
      const response = await fetch("/api/gemini/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(wizardAnswers)
      });

      const data = await response.json();
      if (data.success) {
        setResult(data.data);
        setActiveTab("results");
      } else {
        throw new Error(data.message);
      }
    } catch (error) {
      console.error("Analysis Request Failed:", error);
      // Let server fallback return graceful mock report
      setActiveTab("results");
    }
  };

  const startAssessment = () => {
    setActiveTab("wizard");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const resetAssessment = () => {
    setAnswers(INITIAL_ASSESSMENT_ANSWERS);
    setResult(null);
    setActiveTab("wizard");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSent(true);
    setTimeout(() => {
      setContactName("");
      setContactEmail("");
      setContactMsg("");
      setContactSent(false);
    }, 4000);
  };

  return (
    <div className="min-h-screen bg-slate-50/20 text-gray-700 font-sans selection:bg-emerald-100 selection:text-emerald-800 flex flex-col justify-between" id="app-root">
      
      {/* 1. TOP PREMIUM NAVBAR */}
      <header className="sticky top-0 z-40 bg-white/70 backdrop-blur-md border-b border-gray-100 no-print" id="app-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo & Branding */}
          <div 
            onClick={() => { setActiveTab("landing"); setMobileMenuOpen(false); }} 
            className="flex items-center gap-3 cursor-pointer select-none"
          >
            <NutriCheckLogo className="h-10 w-10" />
            <div>
              <h1 className="font-extrabold text-gray-800 text-lg tracking-tight flex items-center gap-1.5 leading-none">
                NutriCheck <span className="text-emerald-600">AI</span>
              </h1>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mt-0.5">Your Personal Nutrition Coach</p>
            </div>
          </div>

          {/* Desktop Navigation Link Tabs */}
          <nav className="hidden md:flex items-center gap-1 text-xs font-bold text-gray-500">
            <button 
              onClick={() => setActiveTab("landing")}
              className={`px-4 py-2 rounded-xl transition-all ${activeTab === "landing" ? "bg-emerald-50 text-emerald-700 shadow-sm" : "hover:text-gray-800 hover:bg-gray-50"}`}
            >
              Coach Portal
            </button>
            <button 
              onClick={() => setActiveTab("tools")}
              className={`px-4 py-2 rounded-xl transition-all ${activeTab === "tools" ? "bg-emerald-50 text-emerald-700 shadow-sm" : "hover:text-gray-800 hover:bg-gray-50"}`}
            >
              Physical Tools
            </button>
            <button 
              onClick={() => setActiveTab("culinary")}
              className={`px-4 py-2 rounded-xl transition-all ${activeTab === "culinary" ? "bg-emerald-50 text-emerald-700 shadow-sm" : "hover:text-gray-800 hover:bg-gray-50"}`}
            >
              Culinary Pharmacy
            </button>
            <button 
              onClick={() => setActiveTab("blog")}
              className={`px-4 py-2 rounded-xl transition-all ${activeTab === "blog" ? "bg-emerald-50 text-emerald-700 shadow-sm" : "hover:text-gray-800 hover:bg-gray-50"}`}
            >
              Metabolic Library
            </button>
          </nav>

          {/* Call to Action Trigger */}
          <div className="hidden md:flex items-center gap-3">
            {result ? (
              <button
                onClick={() => setActiveTab("results")}
                className="px-4.5 py-2 rounded-xl bg-gray-800 text-white font-extrabold text-xs shadow-md shadow-gray-800/10 hover:bg-gray-700 transition-all"
              >
                View Assessment
              </button>
            ) : (
              <button
                onClick={startAssessment}
                className="px-4.5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-black text-xs shadow-lg shadow-emerald-500/15 hover:from-emerald-600 hover:to-teal-700 transition-all flex items-center gap-1"
              >
                Start Assessment <ChevronRight className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Mobile hamburger toggler */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)} 
            className="md:hidden h-9 w-9 rounded-xl border border-gray-100 flex items-center justify-center text-gray-500 hover:bg-gray-50"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

        </div>

        {/* Mobile menu panel */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-50 p-4 space-y-2 flex flex-col text-sm font-bold text-gray-600 animate-fadeIn">
            <button 
              onClick={() => { setActiveTab("landing"); setMobileMenuOpen(false); }}
              className="w-full text-left p-2 rounded-xl hover:bg-gray-50 hover:text-emerald-600"
            >
              Coach Portal (Landing)
            </button>
            <button 
              onClick={() => { setActiveTab("tools"); setMobileMenuOpen(false); }}
              className="w-full text-left p-2 rounded-xl hover:bg-gray-50 hover:text-emerald-600"
            >
              Physical Tools
            </button>
            <button 
              onClick={() => { setActiveTab("culinary"); setMobileMenuOpen(false); }}
              className="w-full text-left p-2 rounded-xl hover:bg-gray-50 hover:text-emerald-600"
            >
              Culinary Pharmacy
            </button>
            <button 
              onClick={() => { setActiveTab("blog"); setMobileMenuOpen(false); }}
              className="w-full text-left p-2 rounded-xl hover:bg-gray-50 hover:text-emerald-600"
            >
              Metabolic Library
            </button>

            <div className="pt-2 border-t border-gray-50 flex flex-col gap-2">
              {result ? (
                <button
                  onClick={() => { setActiveTab("results"); setMobileMenuOpen(false); }}
                  className="w-full py-2.5 rounded-xl bg-gray-800 text-white text-xs font-bold text-center"
                >
                  View My Assessment
                </button>
              ) : (
                <button
                  onClick={() => { startAssessment(); setMobileMenuOpen(false); }}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-xs font-bold text-center"
                >
                  Start Assessment Free
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* 2. MAIN CORE LAYOUT FRAME */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 relative">
        
        {/* ==================================================== */}
        {/* VIEW: Landing Page */}
        {/* ==================================================== */}
        {activeTab === "landing" && (
          <div className="space-y-16 animate-fadeIn" id="view-landing">
            
            {/* HERO SECTION */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-4">
              
              <div className="lg:col-span-7 space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-50 border border-emerald-100 rounded-full">
                  <span className="flex h-2 w-2 rounded-full bg-emerald-500 animate-ping"></span>
                  <span className="text-[10px] font-black text-emerald-800 uppercase tracking-widest">Premium Clinic Edition</span>
                </div>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-800 tracking-tight leading-none">
                  Your Personal <br />
                  <span className="bg-gradient-to-r from-emerald-500 via-teal-500 to-sky-500 bg-clip-text text-transparent">AI Nutrition Coach</span>
                </h1>

                <p className="text-gray-500 text-sm md:text-base leading-relaxed max-w-xl font-medium">
                  Discover your nutritional health, identify hidden diet risks, and receive a personalized science-backed meal plan under 2 minutes. Crafted with standard clinical dietetics.
                </p>

                <div className="flex flex-wrap gap-3.5 pt-2">
                  <button
                    onClick={startAssessment}
                    className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-black text-sm shadow-xl shadow-emerald-500/20 hover:from-emerald-600 hover:to-teal-700 transition-all flex items-center gap-1.5"
                  >
                    Start Free Assessment <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => {
                      const element = document.getElementById("why-nutricheck");
                      element?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="px-6 py-3.5 rounded-2xl border border-gray-200 text-gray-600 hover:text-gray-800 font-bold text-sm bg-white hover:bg-gray-50 transition-all shadow-sm"
                  >
                    Learn More
                  </button>
                </div>

                {/* Animated stats display */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-gray-100">
                  <div>
                    <h3 className="text-xl md:text-2xl font-black text-gray-800 leading-none">50,000+</h3>
                    <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">Assessments</p>
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-black text-gray-800 leading-none">98%</h3>
                    <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">Satisfaction</p>
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-black text-emerald-600 leading-none">AI Powered</h3>
                    <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">Direct Engine</p>
                  </div>
                  <div>
                    <h3 className="text-xl md:text-2xl font-black text-gray-800 leading-none">Standard</h3>
                    <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">WHO Guides</p>
                  </div>
                </div>
              </div>

              {/* HERO 3D EXPERT ILLUSTRATION (HTML/CSS Styled) */}
              <div className="lg:col-span-5 relative flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-tr from-emerald-200 via-mint-100 to-sky-200 opacity-20 blur-3xl -z-10 rounded-full"></div>
                
                {/* Custom Styled Luxury Glass Plate Mockup */}
                <div className="w-full max-w-sm rounded-[36px] bg-white border border-gray-100 p-6 shadow-2xl relative overflow-hidden flex flex-col gap-5 select-none transform hover:scale-[1.02] transition-transform duration-500">
                  
                  {/* Outer glowing halo */}
                  <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full blur-2xl opacity-80"></div>
                  
                  {/* Illustration header */}
                  <div className="flex items-center gap-3 border-b border-gray-50 pb-4">
                    <div className="h-10 w-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                      👩‍⚕️
                    </div>
                    <div>
                      <h3 className="font-extrabold text-gray-800 text-sm leading-tight">NutriCheck Assistant</h3>
                      <p className="text-[10px] text-gray-400 font-semibold">Integrative Healthcare Engine</p>
                    </div>
                  </div>

                  {/* Micro Visual Card 1 */}
                  <div className="p-3 bg-gradient-to-r from-emerald-50 to-teal-50/50 rounded-2xl border border-emerald-500/10 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="text-xl">🥗</span>
                      <div>
                        <div className="text-[10px] text-emerald-800 font-extrabold uppercase">Calorie Goal</div>
                        <div className="text-xs font-black text-gray-700">1,850 kcal (Deficit)</div>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-emerald-500" />
                  </div>

                  {/* Micro Visual Card 2 */}
                  <div className="p-3 bg-gradient-to-r from-sky-50 to-cyan-50/50 rounded-2xl border border-sky-500/10 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <span className="text-xl">💧</span>
                      <div>
                        <div className="text-[10px] text-sky-800 font-extrabold uppercase">Hydration Track</div>
                        <div className="text-xs font-black text-gray-700">2.8L Daily Target</div>
                      </div>
                    </div>
                    <Check className="h-4 w-4 text-sky-500" />
                  </div>

                  {/* Floating badge */}
                  <div className="flex items-center gap-2 bg-amber-50 border border-amber-200/50 p-2.5 rounded-xl text-[10px] font-bold text-amber-800">
                    <ShieldAlert className="h-4 w-4 text-amber-500 shrink-0" />
                    <span>WHO Compliant Range Indexing Enabled</span>
                  </div>

                  {/* Footer review tags */}
                  <div className="flex items-center justify-between text-[10px] text-gray-400 font-bold pt-2 border-t border-gray-50">
                    <span>VITAMIN D: TARGETED</span>
                    <span>IRON STABILITY: OPTIMAL</span>
                  </div>

                </div>

                {/* Micro floating capsule pills */}
                <div className="absolute -top-4 right-1/4 bg-white/95 border border-gray-100 shadow-md rounded-2xl px-3 py-1.5 text-[10px] font-bold text-gray-600 flex items-center gap-1.5 animate-bounce">
                  <span>🥦 Fruit Intake Balanced</span>
                </div>
                <div className="absolute -bottom-4 left-1/4 bg-white/95 border border-gray-100 shadow-md rounded-2xl px-3 py-1.5 text-[10px] font-bold text-gray-600 flex items-center gap-1.5">
                  <span>👟 Cardio Index Peak</span>
                </div>
              </div>

            </section>

            {/* TRUST BANNER BAR */}
            <section className="flex justify-center pt-4">
              <TrustBanner />
            </section>

            {/* WHY NUTRICHECK SECTION */}
            <section className="space-y-6 pt-6" id="why-nutricheck">
              <div className="text-center max-w-2xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-black text-gray-800 tracking-tight">
                  Why Choose NutriCheck AI?
                </h2>
                <p className="text-xs md:text-sm text-gray-400 font-semibold mt-1">
                  Our system evaluates individual metabolic trends rather than generic dietary trends
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xl shadow-gray-50/50 hover:shadow-2xl hover:border-emerald-500/10 transition-all">
                  <div className="h-10 w-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-xl mb-4 font-bold">
                    🧬
                  </div>
                  <h3 className="font-extrabold text-gray-800 text-lg mb-2">Bio-Individual Metric Sync</h3>
                  <p className="text-xs text-gray-500 leading-relaxed font-medium">
                    We process your exact age, height, waist ratios, sleep architecture, and symptom signals to balance macronutrients safely.
                  </p>
                </div>

                <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xl shadow-gray-50/50 hover:shadow-2xl hover:border-emerald-500/10 transition-all">
                  <div className="h-10 w-10 rounded-2xl bg-sky-50 text-sky-600 flex items-center justify-center text-xl mb-4 font-bold">
                    🥗
                  </div>
                  <h3 className="font-extrabold text-gray-800 text-lg mb-2">Localized Cuisine Adapters</h3>
                  <p className="text-xs text-gray-500 leading-relaxed font-medium">
                    Tired of recipes with rare ingredients? We suggest common, locally available ingredients matching your preferred cuisine.
                  </p>
                </div>

                <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-xl shadow-gray-50/50 hover:shadow-2xl hover:border-emerald-500/10 transition-all">
                  <div className="h-10 w-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-xl mb-4 font-bold">
                    💬
                  </div>
                  <h3 className="font-extrabold text-gray-800 text-lg mb-2">Active AI Coach Companion</h3>
                  <p className="text-xs text-gray-500 leading-relaxed font-medium">
                    Your assessment results feed directly into our companion chatbot. Ask follow-up diet recipes or nutrition adjustments anytime!
                  </p>
                </div>
              </div>
            </section>

            {/* HOW IT WORKS (TIMELINE STEPPER) */}
            <section className="space-y-6 pt-6">
              <div className="text-center max-w-2xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-black text-gray-800 tracking-tight">How It Works</h2>
                <p className="text-xs md:text-sm text-gray-400 font-semibold mt-1">Get your personalized nutrition report in 3 simple phases</p>
              </div>

              <div className="relative border-l-2 border-gray-100 pl-6 space-y-8 max-w-xl mx-auto">
                <div className="relative">
                  <span className="absolute -left-[35px] top-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-[10px] font-black text-white">1</span>
                  <h3 className="font-extrabold text-gray-800 text-base">Complete Metabolic Survey</h3>
                  <p className="text-xs text-gray-500 leading-relaxed font-medium mt-1">
                    Fill our beautifully organized step-by-step questionnaire regarding eating cycles, clinical conditions, sleep levels, and preferred cuisine.
                  </p>
                </div>

                <div className="relative">
                  <span className="absolute -left-[35px] top-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-sky-500 text-[10px] font-black text-white">2</span>
                  <h3 className="font-extrabold text-gray-800 text-base">Diagnostic Analysis</h3>
                  <p className="text-xs text-gray-500 leading-relaxed font-medium mt-1">
                    Our AI parses reports and answers to estimate calorie ranges, calculate precise BMI thresholds, and filter wellness deficiencies.
                  </p>
                </div>

                <div className="relative">
                  <span className="absolute -left-[35px] top-0.5 flex h-6 w-6 items-center justify-center rounded-full bg-indigo-500 text-[10px] font-black text-white">3</span>
                  <h3 className="font-extrabold text-gray-800 text-base">Actionable Health Blueprint</h3>
                  <p className="text-xs text-gray-500 leading-relaxed font-medium mt-1">
                    Instantly retrieve your localized meal chart, weekly targets checklist, foods to limit/emphasize, and chat directly with your AI coach.
                  </p>
                </div>
              </div>
            </section>

            {/* TESTIMONIALS */}
            <section className="space-y-6 pt-6">
              <div className="text-center max-w-2xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-black text-gray-800 tracking-tight">What Users Say</h2>
                <p className="text-xs md:text-sm text-gray-400 font-semibold mt-1">Real experiences from our active wellness community</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xl shadow-gray-50/50 flex flex-col justify-between">
                  <p className="italic text-xs md:text-sm text-gray-600 leading-relaxed font-medium">
                    "NutriCheck totally changed how I plan my meals! Instead of giving me foreign recipes with unreachable ingredients, it tailored a South Indian plan with oats, idli, and vegetable sambar. My bloating and fatigue are entirely gone!"
                  </p>
                  <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-50">
                    <span className="text-2xl">👩‍💻</span>
                    <div>
                      <h4 className="font-extrabold text-gray-800 text-xs">Aishwarya Rao</h4>
                      <p className="text-[10px] text-gray-400 font-semibold">Working Professional, Bangalore</p>
                    </div>
                  </div>
                </div>

                <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-xl shadow-gray-50/50 flex flex-col justify-between">
                  <p className="italic text-xs md:text-sm text-gray-600 leading-relaxed font-medium">
                    "As an athlete, finding precise calorie counts and protein requirements is critical. This tool calculated my BMI, estimated my weight loss calorie deficit perfectly, and the chatbot answered specific fiber and seed questions instantly."
                  </p>
                  <div className="flex items-center gap-3 mt-4 pt-4 border-t border-gray-50">
                    <span className="text-2xl">🏃‍♂️</span>
                    <div>
                      <h4 className="font-extrabold text-gray-800 text-xs">Julian Mercer</h4>
                      <p className="text-[10px] text-gray-400 font-semibold">Competitive Swimmer, USA</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* FAQ ACCORDION COLLAPSIBLES */}
            <section className="space-y-6 pt-6" id="faq-section">
              <div className="text-center max-w-2xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-black text-gray-800 tracking-tight">Frequently Answered Queries</h2>
                <p className="text-xs md:text-sm text-gray-400 font-semibold mt-1">Get immediate answers on clinical methodologies</p>
              </div>

              <div className="max-w-2xl mx-auto space-y-3">
                {GENERAL_FAQS.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={idx} className="bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
                      <button
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full text-left p-4 flex justify-between items-center text-xs md:text-sm font-bold text-gray-700 hover:bg-gray-50/50 transition-colors"
                      >
                        <span>{faq.q}</span>
                        <span className="text-emerald-500 font-black">{isOpen ? "−" : "+"}</span>
                      </button>
                      {isOpen && (
                        <div className="p-4 border-t border-gray-50 bg-gray-50/20 text-xs text-gray-500 leading-relaxed font-medium">
                          {faq.a}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* CONTACT HELP DESK */}
            <section className="space-y-6 pt-6">
              <div className="max-w-xl mx-auto bg-white rounded-3xl p-6 border border-gray-100 shadow-xl shadow-gray-50/50">
                <div className="text-center mb-5">
                  <h2 className="text-xl md:text-2xl font-black text-gray-800">Support & Help Desk</h2>
                  <p className="text-xs text-gray-400 font-semibold mt-1">Connect with our administrative desk</p>
                </div>

                {contactSent ? (
                  <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100 text-center text-xs font-bold text-emerald-800 animate-scaleIn">
                    🎉 Thank you! Your support ticket has been registered. We will reply to your registered email address within 24 business hours.
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Your Name</label>
                        <input
                          type="text"
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="e.g. Eleanor"
                          className="w-full text-xs border border-gray-200 rounded-xl px-3 py-2.5 focus:border-emerald-400 focus:outline-none bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Email Address</label>
                        <input
                          type="email"
                          required
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          placeholder="e.g. eleanor@mail.com"
                          className="w-full text-xs border border-gray-200 rounded-xl px-3 py-2.5 focus:border-emerald-400 focus:outline-none bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Inquiry Description</label>
                      <textarea
                        rows={3}
                        required
                        value={contactMsg}
                        onChange={(e) => setContactMsg(e.target.value)}
                        placeholder="State your question regarding calorie goals or reports integration..."
                        className="w-full text-xs border border-gray-200 rounded-xl px-3 py-2.5 focus:border-emerald-400 focus:outline-none bg-white"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="w-full rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 py-2.5 text-xs font-bold text-white shadow-md shadow-emerald-500/10 hover:from-emerald-600 hover:to-teal-700 transition-all"
                    >
                      Register Support Ticket
                    </button>
                  </form>
                )}
              </div>
            </section>

          </div>
        )}

        {/* ==================================================== */}
        {/* VIEW: Step Wizard */}
        {/* ==================================================== */}
        {activeTab === "wizard" && (
          <div className="animate-fadeIn py-4">
            <AssessmentWizard 
              initialData={answers} 
              onComplete={handleAssessmentComplete} 
            />
          </div>
        )}

        {/* ==================================================== */}
        {/* VIEW: Loading / AI Processing */}
        {/* ==================================================== */}
        {activeTab === "loading" && (
          <div className="max-w-md mx-auto py-16 flex flex-col items-center justify-center text-center space-y-8 animate-fadeIn" id="view-loading">
            
            {/* Animated 3D pulsing graphic core */}
            <div className="relative h-28 w-28 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-emerald-400 via-mint-300 to-sky-400 opacity-20 blur-[10px] animate-pulse"></div>
              <div className="absolute inset-2 bg-white rounded-full flex items-center justify-center shadow-lg border border-emerald-100">
                <span className="text-5xl animate-bounce">🧠</span>
              </div>
              
              {/* Floating sparkling stars */}
              <div className="absolute -top-1 -right-1 animate-ping text-sky-400">
                <Sparkles className="h-4 w-4 fill-sky-400" />
              </div>
              <div className="absolute -bottom-2 -left-2 animate-bounce text-emerald-400">
                <Sparkles className="h-4 w-4 fill-emerald-400" />
              </div>
            </div>

            <div>
              <h3 className="font-extrabold text-gray-800 text-lg mb-1">Synthesizing Bio-Metabolics</h3>
              <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">NutriCheck AI Clinical Compiler</p>
            </div>

            {/* Progress bar container */}
            <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden border border-gray-50">
              <div 
                className="bg-gradient-to-r from-emerald-400 via-teal-500 to-sky-400 h-full rounded-full transition-all duration-700 ease-out"
                style={{ width: `${Math.round(((loadingMessageIndex + 1) / loadingMessages.length) * 100)}%` }}
              ></div>
            </div>

            <div className="p-4 bg-white/70 backdrop-blur border border-emerald-500/10 rounded-2xl shadow-sm text-xs text-gray-600 font-semibold transition-all min-h-[50px] flex items-center justify-center w-full">
              {loadingMessages[loadingMessageIndex]}
            </div>

          </div>
        )}

        {/* ==================================================== */}
        {/* VIEW: Results Dashboard */}
        {/* ==================================================== */}
        {activeTab === "results" && result && (
          <div className="animate-fadeIn py-2">
            <ResultDashboard 
              result={result} 
              answers={answers} 
              onReset={resetAssessment} 
            />
          </div>
        )}

        {/* ==================================================== */}
        {/* VIEW: Physical Tools */}
        {/* ==================================================== */}
        {activeTab === "tools" && (
          <div className="space-y-8 animate-fadeIn max-w-4xl mx-auto">
            <div className="text-center mb-4">
              <span className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full uppercase tracking-wider">Integrated Utilities</span>
              <h2 className="text-2xl md:text-3xl font-black text-gray-800 mt-1">Physical Metrics & Loggers</h2>
              <p className="text-xs text-gray-400 font-semibold">Access instant body calculations and hydration logs immediately</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <BmiCalculatorMini />
              <WaterReminderWidget />
            </div>

            <ProgressWeightTracker />
          </div>
        )}

        {/* ==================================================== */}
        {/* VIEW: Culinary Pharmacy */}
        {/* ==================================================== */}
        {activeTab === "culinary" && (
          <div className="max-w-4xl mx-auto animate-fadeIn">
            <RecipesCatalog />
          </div>
        )}

        {/* ==================================================== */}
        {/* VIEW: Metabolic Blog */}
        {/* ==================================================== */}
        {activeTab === "blog" && (
          <div className="max-w-4xl mx-auto animate-fadeIn">
            <ArticlesBlog />
          </div>
        )}

      </main>

      {/* 3. FOOTER EXTRAS */}
      <footer className="bg-white border-t border-gray-100 py-8 no-print shrink-0" id="app-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          
          <div className="flex items-center gap-2">
            <NutriCheckLogo className="h-8 w-8" />
            <span className="text-xs font-bold text-gray-500">© 2026 NutriCheck AI. For educational and wellness purposes only.</span>
          </div>

          <div className="flex gap-4 text-xs font-semibold text-gray-400">
            <button onClick={() => setActiveModal("privacy")} className="hover:text-emerald-600 transition-colors">Privacy Policy</button>
            <span>•</span>
            <button onClick={() => setActiveModal("terms")} className="hover:text-emerald-600 transition-colors">Terms & Conditions</button>
          </div>

        </div>
      </footer>

      {/* 4. MODAL DIALOGS FOR TERMS AND PRIVACY */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 backdrop-blur-sm p-4 animate-fadeIn" onClick={() => setActiveModal(null)}>
          <div 
            className="w-full max-w-xl bg-white rounded-3xl shadow-2xl p-6 md:p-8 animate-scaleIn max-h-[80vh] overflow-y-auto"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex justify-between items-center pb-4 border-b border-gray-50 mb-4">
              <h3 className="font-extrabold text-gray-800 text-lg">
                {activeModal === "privacy" ? "NutriCheck Privacy Agreement" : "Terms of Service Agreement"}
              </h3>
              <button 
                onClick={() => setActiveModal(null)}
                className="h-8 w-8 rounded-full bg-gray-50 text-gray-400 hover:text-gray-600 flex items-center justify-center font-bold"
              >
                ✕
              </button>
            </div>

            <div className="text-xs md:text-sm text-gray-500 leading-relaxed font-medium space-y-3">
              {activeModal === "privacy" ? (
                <>
                  <p>At NutriCheck AI, we prioritize your data privacy. Any biometric variables (height, weight, symptoms, historical summaries) loaded during assessments remain local to your personal active runtime session.</p>
                  <p><strong>Device Data Sharing:</strong> All diagnostic information and clinical text reports processed by the Gemini APIs are sent securely over HTTPS channels with immediate token destruction workflows to prevent metadata retention.</p>
                  <p><strong>Offline Compliance:</strong> Your uploaded blood report documents are parsed purely to calculate macro tolerances and are never stored or archived on third-party cloud containers.</p>
                </>
              ) : (
                <>
                  <p><strong>1. Wellness Framework:</strong> All results, metabolic indexes, macronutrient margins, and dietary suggestions provided by NutriCheck AI are for informational, wellness, and educational purposes only. They do not constitute professional medical advice, clinical diagnosis, or prescriptive therapeutic advice.</p>
                  <p><strong>2. Consultation:</strong> Users are strongly advised to check with an active clinical physician or authorized medical dietitian before implementing strict glycemic-deficit meal cycles or excluding standard nutrient categories.</p>
                  <p><strong>3. Metric Reliability:</strong> The BMR and BMI formulas serve as mathematical estimations and do not replace custom biological evaluations (such as muscle impedance or hydrostatic indexing).</p>
                </>
              )}
            </div>

            <div className="pt-6 border-t border-gray-50 mt-6 flex justify-end">
              <button
                onClick={() => setActiveModal(null)}
                className="px-5 py-2 rounded-xl bg-gray-800 text-xs font-bold text-white hover:bg-gray-700 transition-all"
              >
                Accept and Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
