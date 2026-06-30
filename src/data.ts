import { AssessmentAnswers, Recipe, BlogPost } from "./types";

export const INITIAL_ASSESSMENT_ANSWERS: AssessmentAnswers = {
  name: "",
  age: "",
  gender: "female",
  dob: "",
  height: "",
  weight: "",
  waist: "",
  city: "",
  country: "",
  occupation: "",
  lifestyle: "Working Professional",

  goals: [],

  activity: "Moderately Active",
  exercises: [],
  exerciseFreq: "3",
  sleep: "7",
  stress: "Medium",
  screenTime: "6",
  water: "6",

  medical: [],
  allergies: "",
  medicines: "",
  familyHistory: "",

  dietType: "Vegetarian",
  cuisine: "Indian",
  smoking: "No",
  alcohol: "Socially",
  softDrinks: "Occasionally",
  outsideFood: "1-2 times a week",
  fastFood: "Occasionally",

  breakfastTiming: "08:30 AM",
  lunchTiming: "01:30 PM",
  dinnerTiming: "08:30 PM",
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

  symptoms: [],
  reportsUploaded: [],
};

export const WELLNESS_RECIPES: Recipe[] = [
  {
    id: "r1",
    title: "Premium Mint Avocado Quinoa Bowl",
    category: "High Protein / Heart Healthy",
    time: "15 mins",
    calories: 380,
    protein: 12,
    carbs: 45,
    fats: 16,
    ingredients: [
      "1 cup cooked tri-color quinoa",
      "Half a ripe Hass avocado, sliced",
      "1/2 cup fresh mint leaves, chopped",
      "1/4 cup sprouted organic mung beans",
      "1 tbsp extra virgin cold-pressed olive oil",
      "Juice of half a fresh lemon",
      "Pinch of pink Himalayan salt & cracked black pepper"
    ],
    instructions: [
      "Fluff the warm cooked quinoa and transfer to a wide ceramic bowl.",
      "Gently fold in sprouted mung beans and chopped fresh mint.",
      "Arrange the sliced avocado elegantly over the top.",
      "Drizzle with cold-pressed olive oil and fresh lemon juice.",
      "Garnish with a pinch of Himalayan pink salt and pepper. Serve fresh."
    ],
    imagePrompt: "premium_avocado_quinoa"
  },
  {
    id: "r2",
    title: "High-Protein Almond Berry Chia Parfait",
    category: "Breakfast / Brain Booster",
    time: "10 mins (Prep)",
    calories: 290,
    protein: 14,
    carbs: 28,
    fats: 12,
    ingredients: [
      "3 tbsp organic white chia seeds",
      "1 cup unsweetened almond milk",
      "1/2 cup organic greek yogurt (or coconut yogurt for vegan)",
      "1/2 cup fresh mixed berries (blueberries, raspberries)",
      "1 tbsp raw activated almonds, crushed",
      "1 tsp raw organic forest honey or maple syrup"
    ],
    instructions: [
      "In a glass jar, stir chia seeds and almond milk thoroughly. Let sit in the fridge for at least 2 hours or overnight.",
      "To serve, spoon half of the chia gel into a clear crystal serving glass.",
      "Layer with a smooth whipped greek yogurt barrier.",
      "Add remaining chia gel on top.",
      "Crown with wild fresh berries, crushed raw almonds, and a thin drizzle of pure raw honey."
    ],
    imagePrompt: "chia_berry_parfait"
  },
  {
    id: "r3",
    title: "Golden Turmeric Lentil & Spinach Soup",
    category: "Immunity / Gut Restoring",
    time: "25 mins",
    calories: 240,
    protein: 15,
    carbs: 32,
    fats: 6,
    ingredients: [
      "1/2 cup washed organic split red lentils",
      "2 cups organic baby spinach, freshly washed",
      "1/2 tsp ground raw turmeric root",
      "1 tsp grated ginger & 2 crushed garlic cloves",
      "1/2 tsp cumin seeds",
      "1 tsp cold-pressed virgin coconut oil",
      "Lemon wedges for serving"
    ],
    instructions: [
      "Heat coconut oil in a saucepan, add cumin seeds, and let them sputter.",
      "Sauté the crushed garlic, grated ginger, and turmeric until aromatic (about 1 minute).",
      "Add washed red lentils and 3 cups of pure water. Bring to a boil, then simmer on low-medium for 15 minutes.",
      "Once lentils are creamy and cooked, stir in fresh baby spinach until wilted.",
      "Serve warm in a wellness bowl with a fresh squeeze of lemon."
    ],
    imagePrompt: "turmeric_lentil_soup"
  },
  {
    id: "r4",
    title: "Grilled Herbal Tofu with Broccoli Medley",
    category: "Vegan / Low Glycemic",
    time: "20 mins",
    calories: 310,
    protein: 18,
    carbs: 18,
    fats: 14,
    ingredients: [
      "150g extra firm organic tofu, cubed",
      "1 cup broccoli florets",
      "1/2 cup sliced red bell peppers",
      "1 tbsp sesame oil",
      "1 tbsp low-sodium tamari (gluten-free soy sauce)",
      "1 tsp toasted white sesame seeds",
      "Fresh sprigs of coriander"
    ],
    instructions: [
      "Press the extra firm tofu to remove water, then cut into neat uniform cubes.",
      "Toss tofu cubes gently with tamari and a pinch of black pepper.",
      "Lightly pan-grill the tofu cubes in sesame oil until golden on all sides.",
      "Steam broccoli florets and bell peppers until tender-crisp (3 minutes).",
      "Combine tofu and broccoli medley in a premium plate, garnish with toasted sesame seeds and coriander."
    ],
    imagePrompt: "grilled_tofu_broccoli"
  }
];

export const WELLNESS_BLOGS: BlogPost[] = [
  {
    id: "b1",
    title: "The Silent Epidemic of Circadian Insulin Resistance",
    category: "Science-Backed Nutrition",
    readTime: "4 min read",
    summary: "How eating late at night compromises metabolic flexibility and resets your biological insulin clock.",
    content: `Recent clinical trials in chronobiology show that our bodies digest, absorb, and metabolize nutrients differently depending on the light cycle. Insulin sensitivity is naturally higher during daytime and drops dramatically as night approaches. 

When you consume calorie-dense meals past 8:30 PM, your body is biologically prepared to sleep, not synthesize glucose. This results in prolonged elevated blood sugars, higher visceral fat accumulation, and morning fatigue. Aligning your meals strictly with daylight (a 10-hour eating window) helps restore metabolic harmony, promotes digestive rest, and can help resolve stubborn belly fat.`,
    imagePrompt: "circadian_eating"
  },
  {
    id: "b2",
    title: "Understanding Gut-Brain Bio-feedback & Micronutrients",
    category: "Mental Health & Diet",
    readTime: "3 min read",
    summary: "Why anxiety, brain fog, and low mood are frequently triggered by sub-optimal mineral reserves and low microbiome diversity.",
    content: `Over 90% of your body's serotonin receptors reside in the enteric nervous system of the digestive gut. When your diet is low in prebiotic fibers (soluble plant starches, whole vegetables) and rich in processed sugars, pathogenic gut strains proliferate.

These strains secrete toxic metabolites that cross the blood-brain barrier via the vagus nerve, initiating mild neuroinflammation. Furthermore, deficiencies in active Vitamin B12, Vitamin D, and Zinc impair the synthesis of neurotransmitters. Enhancing prebiotic fiber intake and supplementing trace minerals often reverses persistent brain fog and elevates daily stress resilience.`,
    imagePrompt: "gut_brain_axis"
  },
  {
    id: "b3",
    title: "The Protein Leverage Hypothesis Explained",
    category: "Weight Management",
    readTime: "5 min read",
    summary: "Why our bodies keep triggering hunger signals until a precise amino acid baseline is reached.",
    content: `The Protein Leverage Hypothesis suggests that humans, like many other species, have a powerful, appetite-driven biological mechanism to consume a specific absolute quantity of protein daily. 

If your breakfast or lunch consists primarily of simple starches or fats (like white toast, sugary cereals, or plain tea), your brain will maintain high levels of Ghrelin (the hunger hormone), prompting you to overeat throughout the day in a subconscious effort to find nitrogen-rich amino acids. Meeting your protein target (around 1.2g to 1.6g per kilogram of target body weight) early in the morning shuts off continuous cravings, stabilizes blood glucose, and supports Lean Body Mass synthesis.`,
    imagePrompt: "protein_leverage"
  }
];

export const GENERAL_FAQS = [
  {
    q: "Is the NutriCheck AI assessment scientifically sound?",
    a: "Yes, our algorithm leverages standard health guidelines from the World Health Organization (WHO), the American Heart Association, and established dietary reference intakes (DRIs) for calorie, macro, and micro-nutrient estimates. The analysis provides reliable educational and wellness insights."
  },
  {
    q: "How does the AI choose local food options for my meal plan?",
    a: "During step 5, we ask for your preferred cuisine (e.g., South Indian, North Indian, Mediterranean, Asian) and your dietary restrictions (Vegetarian, Vegan, Jain). The AI integrates matching traditional ingredients (like ragi, brown rice, whole lentils, millet, or olive oil) so that your meal plan is ultra-practical to source and follow."
  },
  {
    q: "Can I connect this application to my wearable fitness devices?",
    a: "While this version is optimized for structured manual assessments and interactive AI coaching, future premium updates plan to support Fitbit, Apple Health, and Garmin API sync to update your metrics in real-time."
  },
  {
    q: "What does my 'Nutrition Score' mean?",
    a: "Your Nutrition Score (0-100) is a weighted calculation reflecting your overall dietary quality, symptom load, systemic medical history risk, water intake, sleep cycles, and physical activity index. Scoring above 80 represents optimal, thriving wellness."
  }
];
