export interface AssessmentAnswers {
  name: string;
  age: string;
  gender: string;
  dob: string;
  height: string;
  weight: string;
  waist: string;
  city: string;
  country: string;
  occupation: string;
  lifestyle: string;

  goals: string[];

  activity: string;
  exercises: string[];
  exerciseFreq: string;
  sleep: string;
  stress: string;
  screenTime: string;
  water: string;

  medical: string[];
  allergies: string;
  medicines: string;
  familyHistory: string;

  dietType: string;
  cuisine: string;
  smoking: string;
  alcohol: string;
  softDrinks: string;
  outsideFood: string;
  fastFood: string;

  breakfastTiming: string;
  lunchTiming: string;
  dinnerTiming: string;
  snacks: string;
  lateNight: string;
  fruitIntake: string;
  vegIntake: string;
  milkIntake: string;
  paneerFreq: string;
  lentilsFreq: string;
  eggsFreq: string;
  chickenFreq: string;
  fishFreq: string;
  sugarConsumption: string;
  sweetFreq: string;
  bakeryFreq: string;
  processedFreq: string;

  symptoms: string[];
  reportsUploaded: string[];
}

export interface BmiInfo {
  value: number;
  category: string;
  description: string;
}

export interface CaloriesInfo {
  maintenance: number;
  weightLoss: number;
  weightGain: number;
  proteinGrams: number;
  carbsGrams: number;
  fatsGrams: number;
  fiberGrams: number;
  waterLiters: number;
}

export interface HealthIssue {
  title: string;
  severity: "high" | "medium" | "low";
  category: string;
  description: string;
}

export interface DietMealChart {
  morning: string;
  breakfast: string;
  midMorning: string;
  lunch: string;
  eveningSnack: string;
  dinner: string;
  beforeBed: string;
}

export interface FoodSuggestion {
  food: string;
  reason: string;
  benefit?: string;
  alternative?: string;
}

export interface AssessmentResult {
  nutritionScore: number;
  bmi: BmiInfo;
  calories: CaloriesInfo;
  summary: string;
  issues: HealthIssue[];
  dietChart: DietMealChart;
  foodsToEatMore: FoodSuggestion[];
  foodsToLimit: FoodSuggestion[];
  weeklyGoals: string[];
}

export interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
  timestamp: Date;
}

export interface Recipe {
  id: string;
  title: string;
  category: string;
  time: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  ingredients: string[];
  instructions: string[];
  imagePrompt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  category: string;
  readTime: string;
  summary: string;
  content: string;
  imagePrompt: string;
}
