import React, { useState } from "react";
import { 
  User, 
  Activity, 
  Smile, 
  FileText, 
  Heart, 
  Apple, 
  Coffee, 
  CheckSquare, 
  UploadCloud, 
  ChevronRight, 
  ChevronLeft, 
  Save, 
  Clock, 
  Flame, 
  Plus, 
  Sparkles, 
  AlertCircle,
  FileSpreadsheet,
  X
} from "lucide-react";
import { AssessmentAnswers } from "../types";

interface AssessmentWizardProps {
  onComplete: (data: AssessmentAnswers) => void;
  initialData: AssessmentAnswers;
}

export function AssessmentWizard({ onComplete, initialData }: AssessmentWizardProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [answers, setAnswers] = useState<AssessmentAnswers>(initialData);
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<{ name: string; type: string; size: string }[]>([]);

  const totalSteps = 8;
  const estimatedTime = "About 2 minutes";

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setAnswers(prev => ({ ...prev, [name]: value }));
  };

  const toggleGoal = (goal: string) => {
    setAnswers(prev => {
      const current = [...prev.goals];
      const index = current.indexOf(goal);
      if (index > -1) current.splice(index, 1);
      else current.push(goal);
      return { ...prev, goals: current };
    });
  };

  const toggleMedical = (med: string) => {
    setAnswers(prev => {
      const current = [...prev.medical];
      const index = current.indexOf(med);
      if (index > -1) current.splice(index, 1);
      else current.push(med);
      return { ...prev, medical: current };
    });
  };

  const toggleSymptom = (sym: string) => {
    setAnswers(prev => {
      const current = [...prev.symptoms];
      const index = current.indexOf(sym);
      if (index > -1) current.splice(index, 1);
      else current.push(sym);
      return { ...prev, symptoms: current };
    });
  };

  const toggleExercise = (exe: string) => {
    setAnswers(prev => {
      const current = [...prev.exercises];
      const index = current.indexOf(exe);
      if (index > -1) current.splice(index, 1);
      else current.push(exe);
      return { ...prev, exercises: current };
    });
  };

  // MOCK FILE UPLOAD HANDLERS
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const newFiles = Array.from(e.dataTransfer.files).map((file: any) => ({
        name: file.name,
        type: file.type || "application/pdf",
        size: (file.size / 1024 / 1024).toFixed(2) + " MB"
      }));
      setUploadedFiles(prev => [...prev, ...newFiles]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const newFiles = Array.from(e.target.files).map((file: any) => ({
        name: file.name,
        type: file.type || "application/pdf",
        size: (file.size / 1024 / 1024).toFixed(2) + " MB"
      }));
      setUploadedFiles(prev => [...prev, ...newFiles]);
    }
  };

  const removeFile = (index: number) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      // Complete Assessment & trigger parent handler
      const finalAnswers = {
        ...answers,
        reportsUploaded: uploadedFiles.map(f => f.name)
      };
      onComplete(finalAnswers);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const percentageProgress = Math.round((currentStep / totalSteps) * 100);

  return (
    <div className="max-w-3xl mx-auto rounded-3xl bg-white/80 backdrop-blur-md border border-emerald-500/10 shadow-2xl p-6 md:p-8 relative" id="assessment-wizard">
      {/* Decorative absolute glow grids */}
      <div className="absolute top-0 right-1/4 w-32 h-32 bg-emerald-100 rounded-full blur-3xl opacity-30 -z-10"></div>
      <div className="absolute bottom-0 left-1/4 w-40 h-40 bg-sky-100 rounded-full blur-3xl opacity-30 -z-10"></div>

      {/* Progress Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-5 mb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full uppercase tracking-wider">
              Step {currentStep} of {totalSteps}
            </span>
            <span className="text-xs text-gray-400 font-medium flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" /> {estimatedTime} remaining
            </span>
          </div>
          <h2 className="text-xl md:text-2xl font-black text-gray-800 tracking-tight">
            {currentStep === 1 && "Basic Metabolic Information"}
            {currentStep === 2 && "Primary Wellness & Health Goals"}
            {currentStep === 3 && "Physical Movement & Lifestyle Factors"}
            {currentStep === 4 && "Clinical Medical History & Allergies"}
            {currentStep === 5 && "Dietary Identity & Culinary Style"}
            {currentStep === 6 && "Current Eating Frequency & Timings"}
            {currentStep === 7 && "Systemic Symptoms & Vitality Signals"}
            {currentStep === 8 && "Diagnostic Reports & Documentation"}
          </h2>
        </div>

        {/* Circular indicator or step bar */}
        <div className="flex items-center gap-2">
          <div className="w-32 bg-gray-100 rounded-full h-2 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-emerald-400 to-teal-500 h-full rounded-full transition-all duration-500 ease-out"
              style={{ width: `${percentageProgress}%` }}
            ></div>
          </div>
          <span className="text-xs font-bold text-gray-600">{percentageProgress}% Done</span>
        </div>
      </div>

      {/* STEP CONTAINER */}
      <div className="min-h-[400px] py-2 animate-fadeIn">
        {/* ==================================================== */}
        {/* STEP 1: Basic Information */}
        {/* ==================================================== */}
        {currentStep === 1 && (
          <div className="space-y-6" id="step-basic-info">
            <div className="flex gap-4 items-start bg-emerald-50/40 p-4 rounded-2xl border border-emerald-100/30">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                <User className="h-5 w-5" />
              </div>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">
                We need these physiological metrics to calculate your Basal Metabolic Rate (BMR), estimate skeletal maintenance energy requirements, and index healthy body weight curves.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">Full Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={answers.name}
                  onChange={handleTextChange}
                  placeholder="e.g. Eleanor Vance"
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/10 transition-all bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">Biological Gender</label>
                <select
                  name="gender"
                  value={answers.gender}
                  onChange={handleTextChange}
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none bg-white font-medium text-gray-700"
                >
                  <option value="female">Female</option>
                  <option value="male">Male</option>
                  <option value="other">Other / Rather not say</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">Date of Birth</label>
                <input
                  type="date"
                  name="dob"
                  value={answers.dob}
                  onChange={handleTextChange}
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none bg-white font-medium text-gray-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">Age (Years)</label>
                <input
                  type="number"
                  name="age"
                  required
                  value={answers.age}
                  onChange={handleTextChange}
                  placeholder="e.g. 28"
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">Height (cm)</label>
                <input
                  type="number"
                  name="height"
                  required
                  value={answers.height}
                  onChange={handleTextChange}
                  placeholder="e.g. 172"
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">Weight (kg)</label>
                <input
                  type="number"
                  name="weight"
                  required
                  value={answers.weight}
                  onChange={handleTextChange}
                  placeholder="e.g. 68"
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">Waist Circumference (cm / optional)</label>
                <input
                  type="number"
                  name="waist"
                  value={answers.waist}
                  onChange={handleTextChange}
                  placeholder="e.g. 84"
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">Current City</label>
                <input
                  type="text"
                  name="city"
                  value={answers.city}
                  onChange={handleTextChange}
                  placeholder="e.g. Bangalore"
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">Country</label>
                <input
                  type="text"
                  name="country"
                  value={answers.country}
                  onChange={handleTextChange}
                  placeholder="e.g. India"
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">Occupation</label>
                <input
                  type="text"
                  name="occupation"
                  value={answers.occupation}
                  onChange={handleTextChange}
                  placeholder="e.g. Software Engineer"
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none bg-white"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">Lifestyle Bracket</label>
                <select
                  name="lifestyle"
                  value={answers.lifestyle}
                  onChange={handleTextChange}
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none bg-white font-medium text-gray-700"
                >
                  <option value="Student">Student</option>
                  <option value="Working Professional">Working Professional</option>
                  <option value="Business">Business Owner / Entrepreneur</option>
                  <option value="Homemaker">Homemaker</option>
                  <option value="Senior Citizen">Senior Citizen</option>
                  <option value="Athlete">Full-time Athlete</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* STEP 2: Health Goal */}
        {/* ==================================================== */}
        {currentStep === 2 && (
          <div className="space-y-5" id="step-health-goals">
            <div className="text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wider">Select all that apply to your desired wellness outcome:</div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {[
                "Lose Weight", "Gain Weight", "Reduce Belly Fat", 
                "Build Muscle", "Improve Energy", "Healthy Lifestyle", 
                "Manage Diabetes", "Manage PCOS", "Support Thyroid Health", 
                "Heart Health", "Kidney Health", "Pregnancy Nutrition", 
                "General Fitness", "Sports Performance", "Healthy Aging"
              ].map(goal => {
                const isSelected = answers.goals.includes(goal);
                return (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => toggleGoal(goal)}
                    className={`p-3.5 rounded-2xl border text-left text-xs font-bold transition-all duration-200 flex items-center justify-between ${isSelected ? "border-emerald-500 bg-emerald-50/50 text-emerald-800 shadow-sm shadow-emerald-500/5" : "border-gray-100 bg-gray-50/50 text-gray-600 hover:border-gray-200 hover:bg-gray-100/50"}`}
                  >
                    <span>{goal}</span>
                    <span className={`h-5 w-5 rounded-md border flex items-center justify-center transition-colors ${isSelected ? "bg-emerald-500 border-emerald-600 text-white" : "border-gray-300 bg-white"}`}>
                      {isSelected && <CheckSquare className="h-3.5 w-3.5" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* STEP 3: Lifestyle */}
        {/* ==================================================== */}
        {currentStep === 3 && (
          <div className="space-y-6" id="step-lifestyle-factors">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wider">Daily Physical Activity Index</label>
                <select
                  name="activity"
                  value={answers.activity}
                  onChange={handleTextChange}
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none bg-white font-semibold text-gray-700"
                >
                  <option value="Very Sedentary">Very Sedentary (Minimal walking, desk-job)</option>
                  <option value="Lightly Active">Lightly Active (Slow walking, light chores, 1-2 workouts/wk)</option>
                  <option value="Moderately Active">Moderately Active (Moderate exercises 3-4 days/wk)</option>
                  <option value="Very Active">Very Active (Heavy sports, lifting 5+ days/wk)</option>
                  <option value="Athlete">Competitive Athlete (Double daily split training sessions)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wider">Weekly Exercise Frequency</label>
                <select
                  name="exerciseFreq"
                  value={answers.exerciseFreq}
                  onChange={handleTextChange}
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none bg-white font-semibold text-gray-700"
                >
                  <option value="0">0 days a week (No exercise)</option>
                  <option value="1-2">1 to 2 days a week</option>
                  <option value="3">3 days a week</option>
                  <option value="4-5">4 to 5 days a week</option>
                  <option value="6-7">6 to 7 days a week (Every day)</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-gray-600 mb-2.5 uppercase tracking-wider">Primary Exercise Modalities</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {["Walking", "Running", "Gym", "Yoga", "Sports", "Swimming", "Cycling", "Pilates"].map(exe => {
                    const isChecked = answers.exercises.includes(exe);
                    return (
                      <button
                        key={exe}
                        type="button"
                        onClick={() => toggleExercise(exe)}
                        className={`p-2 rounded-xl border text-center text-xs font-bold transition-all ${isChecked ? "bg-emerald-50 border-emerald-400 text-emerald-700" : "bg-white border-gray-100 text-gray-500 hover:border-gray-200"}`}
                      >
                        {exe}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wider">Average Nightly Sleep (Hours)</label>
                <input
                  type="number"
                  name="sleep"
                  value={answers.sleep}
                  onChange={handleTextChange}
                  placeholder="e.g. 7"
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none bg-white font-semibold text-gray-700"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wider">Subjective Stress Levels</label>
                <select
                  name="stress"
                  value={answers.stress}
                  onChange={handleTextChange}
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none bg-white font-semibold text-gray-700"
                >
                  <option value="Low">Low (Restful, calm, balanced state)</option>
                  <option value="Medium">Medium (Manageable office or domestic friction)</option>
                  <option value="High">High (Chronic workload, fatigue, insomnia signals)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wider">Daily Screen Exposure (Hours)</label>
                <input
                  type="number"
                  name="screenTime"
                  value={answers.screenTime}
                  onChange={handleTextChange}
                  placeholder="e.g. 8"
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wider">Daily Pure Water Intake (Glasses / 250ml)</label>
                <input
                  type="number"
                  name="water"
                  value={answers.water}
                  onChange={handleTextChange}
                  placeholder="e.g. 6"
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none bg-white"
                />
              </div>
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* STEP 4: Medical History */}
        {/* ==================================================== */}
        {currentStep === 4 && (
          <div className="space-y-6" id="step-medical-history">
            <div className="flex gap-4 items-start bg-amber-50/40 p-4 rounded-2xl border border-amber-100/30">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                <AlertCircle className="h-5 w-5" />
              </div>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">
                Disclaimer: The resulting AI recommendations are for informational purposes only. Checking chronic patterns helps the model ensure conservative, safe, low-sodium, and glycemic-conscious meal planning.
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-600 mb-2.5 uppercase tracking-wider">Chronic Clinical Histories</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  "Diabetes", "Prediabetes", "High Blood Pressure", 
                  "Low Blood Pressure", "High Cholesterol", "PCOS", 
                  "Thyroid Disorder", "Fatty Liver", "Kidney Disease", 
                  "Heart Disease", "Asthma", "Anemia", 
                  "Vitamin D Deficiency", "Vitamin B12 Deficiency", "Iron Deficiency", 
                  "Arthritis", "Digestive Issues", "Acidity"
                ].map(med => {
                  const isChecked = answers.medical.includes(med);
                  return (
                    <button
                      key={med}
                      type="button"
                      onClick={() => toggleMedical(med)}
                      className={`p-3 rounded-xl border text-left text-xs font-bold transition-all ${isChecked ? "bg-rose-50 border-rose-300 text-rose-800" : "bg-white border-gray-100 text-gray-600 hover:border-gray-200"}`}
                    >
                      <span>{med}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">Active Medications Currently Prescribed</label>
                <input
                  type="text"
                  name="medicines"
                  value={answers.medicines}
                  onChange={handleTextChange}
                  placeholder="e.g. Metformin 500mg, Thyroxine 50mcg (or write None)"
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">Immediate Food Allergies & Intolerances</label>
                <input
                  type="text"
                  name="allergies"
                  value={answers.allergies}
                  onChange={handleTextChange}
                  placeholder="e.g. Gluten sensitive, Peanuts, Lactose intolerant (or write None)"
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 mb-1.5 uppercase tracking-wider">Family Medical History Notes</label>
                <input
                  type="text"
                  name="familyHistory"
                  value={answers.familyHistory}
                  onChange={handleTextChange}
                  placeholder="e.g. Maternal Type 2 Diabetes, Coronary artery history (or write None)"
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none bg-white"
                />
              </div>
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* STEP 5: Food Preferences */}
        {/* ==================================================== */}
        {currentStep === 5 && (
          <div className="space-y-6" id="step-food-preferences">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wider">Primary Dietary Identity</label>
                <select
                  name="dietType"
                  value={answers.dietType}
                  onChange={handleTextChange}
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none bg-white font-semibold text-gray-700"
                >
                  <option value="Vegetarian">Vegetarian (No meat, eggs are excluded)</option>
                  <option value="Eggetarian">Eggetarian (Vegetarian + Organic whole eggs)</option>
                  <option value="Non Vegetarian">Non Vegetarian (Poultry, seafood, meat included)</option>
                  <option value="Vegan">Vegan (Strictly plant-based, dairy excluded)</option>
                  <option value="Jain">Jain (Vegetarian, no root bulb items like onions, garlic)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wider">Preferred Culinary Style</label>
                <select
                  name="cuisine"
                  value={answers.cuisine}
                  onChange={handleTextChange}
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none bg-white font-semibold text-gray-700"
                >
                  <option value="Indian">General Indian</option>
                  <option value="South Indian">Traditional South Indian (Idli, sambar, buttermilk, millet)</option>
                  <option value="North Indian">Traditional North Indian (Dal, paneer, roti, curd)</option>
                  <option value="Mediterranean">Mediterranean (Hummus, olive oil, chickpeas, greens)</option>
                  <option value="Asian">Asian / Oriental (Stir fries, tofu, light noodles, herbs)</option>
                  <option value="Continental">Continental / Western</option>
                  <option value="Italian">Italian (Whole grains, fresh herbs, tomato sauces)</option>
                  <option value="Mexican">Mexican (Beans, corn, avocado, brown rice)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wider">Smoking Habit Status</label>
                <select
                  name="smoking"
                  value={answers.smoking}
                  onChange={handleTextChange}
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none bg-white font-semibold text-gray-700"
                >
                  <option value="No">No, I do not smoke</option>
                  <option value="Occasionally">Occasionally (Socially/Mildly)</option>
                  <option value="Yes">Yes, regularly</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wider">Alcohol Consumption</label>
                <select
                  name="alcohol"
                  value={answers.alcohol}
                  onChange={handleTextChange}
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none bg-white font-semibold text-gray-700"
                >
                  <option value="Never">Never</option>
                  <option value="Socially">Socially (1-2 drinks/month)</option>
                  <option value="Regularly">Regularly (Multiple times/week)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wider">Carbonated / Soft Drinks</label>
                <select
                  name="softDrinks"
                  value={answers.softDrinks}
                  onChange={handleTextChange}
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none bg-white font-semibold text-gray-700"
                >
                  <option value="Never">Never / Excluded</option>
                  <option value="Occasionally">Occasionally (1-2 times a month)</option>
                  <option value="Frequently">Frequently (Multiple times a week)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wider">Dining Outside / Restaurant Frequency</label>
                <select
                  name="outsideFood"
                  value={answers.outsideFood}
                  onChange={handleTextChange}
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none bg-white font-semibold text-gray-700"
                >
                  <option value="Rarely">Rarely (1-2 times a month)</option>
                  <option value="1-2 times a week">1 to 2 times a week</option>
                  <option value="3+ times a week">3 or more times a week (Regularly)</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* STEP 6: Eating Pattern */}
        {/* ==================================================== */}
        {currentStep === 6 && (
          <div className="space-y-6" id="step-eating-patterns">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-gray-50/60 p-4 rounded-2xl border border-gray-100">
              <div>
                <label className="block text-[10px] font-bold text-gray-500 mb-1 uppercase tracking-wider">Breakfast Timing</label>
                <input
                  type="text"
                  name="breakfastTiming"
                  value={answers.breakfastTiming}
                  onChange={handleTextChange}
                  placeholder="e.g. 08:30 AM"
                  className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs focus:border-emerald-400 focus:outline-none bg-white font-bold text-gray-700"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-500 mb-1 uppercase tracking-wider">Lunch Timing</label>
                <input
                  type="text"
                  name="lunchTiming"
                  value={answers.lunchTiming}
                  onChange={handleTextChange}
                  placeholder="e.g. 01:30 PM"
                  className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs focus:border-emerald-400 focus:outline-none bg-white font-bold text-gray-700"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-500 mb-1 uppercase tracking-wider">Dinner Timing</label>
                <input
                  type="text"
                  name="dinnerTiming"
                  value={answers.dinnerTiming}
                  onChange={handleTextChange}
                  placeholder="e.g. 08:30 PM"
                  className="w-full rounded-xl border border-gray-200 px-3 py-2 text-xs focus:border-emerald-400 focus:outline-none bg-white font-bold text-gray-700"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wider">Snacking Habit</label>
                <select
                  name="snacks"
                  value={answers.snacks}
                  onChange={handleTextChange}
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none bg-white font-semibold text-gray-700"
                >
                  <option value="Never">No Snacking (Only major meals)</option>
                  <option value="Occasionally">Occasionally (Healthy fruit/nuts)</option>
                  <option value="Daily">Daily (Packaged snacks, tea/rusk, cookies)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wider">Late Night Eating Tendency</label>
                <select
                  name="lateNight"
                  value={answers.lateNight}
                  onChange={handleTextChange}
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none bg-white font-semibold text-gray-700"
                >
                  <option value="Rarely">Rarely / Never</option>
                  <option value="Occasionally">Occasionally (Weekends / Netflix hours)</option>
                  <option value="Daily">Daily (Night snacking due to late work hours)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wider">Fresh Fruit Intake</label>
                <select
                  name="fruitIntake"
                  value={answers.fruitIntake}
                  onChange={handleTextChange}
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none bg-white font-semibold text-gray-700"
                >
                  <option value="Daily">Daily (1-2 raw fresh fruits)</option>
                  <option value="Occasionally">Occasionally (2-3 times a week)</option>
                  <option value="Never">Almost Never</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wider font-semibold text-gray-700">Vegetable Intake Level</label>
                <select
                  name="vegIntake"
                  value={answers.vegIntake}
                  onChange={handleTextChange}
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none bg-white font-semibold text-gray-700"
                >
                  <option value="Daily">Daily servings with major meals</option>
                  <option value="Occasionally">Occasionally (1-2 times a week)</option>
                  <option value="Low">Low (Minimal vegetables consumed)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wider">Added White Sugar Intake</label>
                <select
                  name="sugarConsumption"
                  value={answers.sugarConsumption}
                  onChange={handleTextChange}
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none bg-white font-semibold text-gray-700"
                >
                  <option value="None">None (Using zero white sugar)</option>
                  <option value="Moderate">Moderate (1-2 tsp in coffee/tea daily)</option>
                  <option value="High">High (Desserts, sodas, sugars in multiple meals)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-gray-600 mb-2 uppercase tracking-wider font-semibold text-gray-700">Milk / Dairy Frequency</label>
                <select
                  name="milkIntake"
                  value={answers.milkIntake}
                  onChange={handleTextChange}
                  className="w-full rounded-2xl border border-gray-200 px-4 py-3 text-sm focus:border-emerald-400 focus:outline-none bg-white font-semibold text-gray-700"
                >
                  <option value="Daily">Daily consumption (Milk, Curd, Buttermilk)</option>
                  <option value="Occasionally">Occasionally</option>
                  <option value="Never">Never (Dairy Free / Lactose issues)</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* STEP 7: Symptoms */}
        {/* ==================================================== */}
        {currentStep === 7 && (
          <div className="space-y-5" id="step-systemic-symptoms">
            <div className="text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wider">Check any active physical symptoms experienced over the past 30 days:</div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {[
                "Fatigue", "Hair Fall", "Poor Sleep", "Stress", "Anxiety", 
                "Mood Swings", "Weight Gain", "Weight Loss", "Constipation", 
                "Acidity", "Gas", "Bloating", "Weakness", "Headache", 
                "Body Pain", "Joint Pain", "Low Immunity", "Frequent Hunger", 
                "Frequent Thirst", "Dry Skin", "Cold Hands", "Hot Flashes", 
                "Skin Problems", "Brain Fog"
              ].map(sym => {
                const isChecked = answers.symptoms.includes(sym);
                return (
                  <button
                    key={sym}
                    type="button"
                    onClick={() => toggleSymptom(sym)}
                    className={`p-3 rounded-xl border text-left text-xs font-bold transition-all flex items-center justify-between ${isChecked ? "bg-emerald-50 border-emerald-400 text-emerald-800" : "bg-white border-gray-100 text-gray-500 hover:border-gray-200 hover:bg-gray-50"}`}
                  >
                    <span>{sym}</span>
                    {isChecked && <span className="h-2.5 w-2.5 rounded-full bg-emerald-500"></span>}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ==================================================== */}
        {/* STEP 8: Upload Reports */}
        {/* ==================================================== */}
        {currentStep === 8 && (
          <div className="space-y-6" id="step-diagnostic-reports">
            <div className="flex gap-4 items-start bg-emerald-50/40 p-4 rounded-2xl border border-emerald-100/30">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-600">
                <FileSpreadsheet className="h-5 w-5" />
              </div>
              <p className="text-xs text-gray-600 leading-relaxed font-medium">
                Optional: Upload any recent blood profile, vitamin levels, thyroid panels, or lipid sheets. Our AI system will index these parameters to fine-tune your macronutrient margins and dietary exclusions.
              </p>
            </div>

            {/* Interactive Drag & Drop Box */}
            <div 
              onDragEnter={handleDrag}
              onDragOver={handleDrag}
              onDragLeave={handleDrag}
              onDrop={handleDrop}
              className={`border-2 border-dashed rounded-3xl p-8 flex flex-col items-center justify-center text-center transition-all cursor-pointer relative ${dragActive ? "border-emerald-500 bg-emerald-50/30" : "border-gray-200 hover:border-emerald-400 hover:bg-gray-50/30"}`}
            >
              <input
                type="file"
                multiple
                id="file-upload-input"
                onChange={handleFileInput}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
              <div className="h-14 w-14 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-500 mb-4 shadow-sm">
                <UploadCloud className="h-7 w-7" />
              </div>
              <h4 className="font-extrabold text-gray-800 text-sm mb-1">Drag and drop your reports here</h4>
              <p className="text-xs text-gray-400 mb-3 font-semibold">Supports PDF, DOCX, JPEG up to 10MB</p>
              <span className="px-4 py-2 rounded-xl bg-gray-100 text-[10px] font-bold text-gray-600 hover:bg-gray-200 transition-all select-none">
                Browse Files
              </span>
            </div>

            {/* Uploaded Files Table */}
            {uploadedFiles.length > 0 && (
              <div className="space-y-2 animate-fadeIn">
                <div className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Staged Documents ({uploadedFiles.length})</div>
                <div className="divide-y divide-gray-50 rounded-2xl border border-gray-100 bg-white p-3 space-y-2">
                  {uploadedFiles.map((file, i) => (
                    <div key={i} className="flex items-center justify-between text-xs py-2">
                      <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center font-black text-[10px]">
                          PDF
                        </div>
                        <div>
                          <p className="font-bold text-gray-700 truncate max-w-xs">{file.name}</p>
                          <span className="text-[9px] text-gray-400 font-semibold">{file.size}</span>
                        </div>
                      </div>
                      <button 
                        onClick={() => removeFile(i)}
                        className="h-6 w-6 rounded-full hover:bg-red-50 text-gray-400 hover:text-red-500 flex items-center justify-center transition-colors"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* NAVIGATION CONTROLS */}
      <div className="flex items-center justify-between border-t border-gray-100 pt-5 mt-6">
        <button
          type="button"
          onClick={prevStep}
          disabled={currentStep === 1}
          className={`px-5 py-3 rounded-2xl border border-gray-200 text-xs font-extrabold text-gray-500 flex items-center gap-1.5 transition-all ${currentStep === 1 ? "opacity-30 cursor-not-allowed" : "hover:bg-gray-50 hover:text-gray-800"}`}
        >
          <ChevronLeft className="h-4 w-4" /> Previous Step
        </button>

        <div className="flex gap-2">
          {currentStep === 1 && (
            <button
              type="button"
              onClick={() => {
                // Set preset for fast testing
                setAnswers({
                  name: "Eleanor Vance",
                  age: "29",
                  gender: "female",
                  dob: "1997-04-12",
                  height: "168",
                  weight: "64",
                  waist: "78",
                  city: "San Francisco",
                  country: "USA",
                  occupation: "Senior Designer",
                  lifestyle: "Working Professional",
                  goals: ["Lose Weight", "Reduce Belly Fat", "Improve Energy"],
                  activity: "Moderately Active",
                  exercises: ["Gym", "Yoga", "Running"],
                  exerciseFreq: "3",
                  sleep: "7",
                  stress: "Medium",
                  screenTime: "8",
                  water: "6",
                  medical: ["Acidity"],
                  allergies: "None",
                  medicines: "None",
                  familyHistory: "Maternal diabetes",
                  dietType: "Vegetarian",
                  cuisine: "Mediterranean",
                  smoking: "No",
                  alcohol: "Socially",
                  softDrinks: "Occasionally",
                  outsideFood: "1-2 times a week",
                  fastFood: "Occasionally",
                  breakfastTiming: "08:15 AM",
                  lunchTiming: "01:15 PM",
                  dinnerTiming: "08:15 PM",
                  snacks: "Occasionally",
                  lateNight: "Rarely",
                  fruitIntake: "Occasionally",
                  vegIntake: "Daily",
                  milkIntake: "Daily",
                  paneerFreq: "2-3 times a week",
                  lentilsFreq: "Daily",
                  eggsFreq: "Never",
                  chickenFreq: "Never",
                  fishFreq: "Never",
                  sugarConsumption: "Moderate",
                  sweetFreq: "Rarely",
                  bakeryFreq: "Rarely",
                  processedFreq: "Occasionally",
                  symptoms: ["Fatigue", "Acidity", "Bloating", "Brain Fog"],
                  reportsUploaded: []
                });
              }}
              className="px-3 py-3 rounded-2xl bg-amber-50 hover:bg-amber-100 text-[10px] font-bold text-amber-800 transition-all flex items-center gap-1 border border-amber-200/50"
            >
              <Sparkles className="h-3.5 w-3.5" /> Auto-Fill Demo
            </button>
          )}

          <button
            type="button"
            onClick={nextStep}
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 text-xs font-black text-white hover:from-emerald-600 hover:to-teal-700 transition-all shadow-lg shadow-emerald-500/20 flex items-center gap-1.5"
          >
            {currentStep === totalSteps ? "Generate My Report" : "Save & Continue"}{" "}
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
