import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialized Gemini client
let aiClient: GoogleGenAI | null = null;
function getGenAI(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
      aiClient = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });
    }
  }
  return aiClient;
}

// -------------------------------------------------------------
// Fallback generator when GEMINI_API_KEY is not set or fails
// -------------------------------------------------------------
function generateMockResponse(data: any) {
  const name = data.name || "Healthy Guest";
  const age = Number(data.age) || 30;
  const height = Number(data.height) || 170;
  const weight = Number(data.weight) || 70;
  const gender = data.gender || "male";
  const activity = data.activity || "moderately active";
  const goals = data.goals || ["Healthy Lifestyle"];
  const medical = data.medical || [];
  const dietType = data.dietType || "Vegetarian";
  const cuisine = data.cuisine || "Indian";
  const symptoms = data.symptoms || [];

  // Simple BMI calculation
  const heightMeters = height / 100;
  const bmiValue = Number((weight / (heightMeters * heightMeters)).toFixed(1));
  let bmiCategory = "Healthy";
  let bmiDescription = "Your weight is within the normal and healthy range.";
  if (bmiValue < 18.5) {
    bmiCategory = "Underweight";
    bmiDescription = "Your weight is below the standard healthy range. Focus on calorie-dense, nutrient-dense meals.";
  } else if (bmiValue >= 25 && bmiValue < 30) {
    bmiCategory = "Overweight";
    bmiDescription = "Your weight is slightly higher than the standard healthy range. Balanced portions can support wellness.";
  } else if (bmiValue >= 30) {
    bmiCategory = "Obese";
    bmiDescription = "Your BMI indicates obesity. Personalized caloric deficit, structural lifestyle adjustments, and consulting a healthcare professional are recommended.";
  }

  // BMR & Daily Calorie estimates
  let bmr = 10 * weight + 6.25 * height - 5 * age + (gender === "male" ? 5 : -161);
  let multiplier = 1.2;
  if (activity === "lightly active") multiplier = 1.375;
  else if (activity === "moderately active") multiplier = 1.55;
  else if (activity === "very active") multiplier = 1.725;
  else if (activity === "athlete") multiplier = 1.9;

  const maintenance = Math.round(bmr * multiplier);
  const weightLoss = maintenance - 500;
  const weightGain = maintenance + 400;

  // Simple macronutrients split
  const proteinGrams = Math.round(weight * (activity === "athlete" ? 1.8 : 1.2));
  const fatsGrams = Math.round((maintenance * 0.25) / 9);
  const carbsGrams = Math.round((maintenance - (proteinGrams * 4 + fatsGrams * 9)) / 4);
  const fiberGrams = gender === "male" ? 38 : 25;
  const waterLiters = Math.round((weight * 0.033) * 10) / 10;

  // Set nutrition score dynamically based on active lifestyle, low medical issues, and symptoms
  let score = 85;
  if (activity === "very sedentary") score -= 15;
  if (medical.length > 0) score -= Math.min(20, medical.length * 6);
  if (symptoms.length > 0) score -= Math.min(20, symptoms.length * 4);
  score = Math.max(45, Math.min(100, score));

  return {
    nutritionScore: score,
    bmi: {
      value: bmiValue,
      category: bmiCategory,
      description: bmiDescription
    },
    calories: {
      maintenance,
      weightLoss,
      weightGain,
      proteinGrams,
      carbsGrams,
      fatsGrams,
      fiberGrams,
      waterLiters
    },
    summary: `Hi ${name}, based on your details, your current wellness profile indicates a ${activity} lifestyle with a primary goal of ${goals.join(", ")}. Your nutritional balance looks ${score > 80 ? "excellent" : score > 65 ? "good" : "in need of structured improvements"}. By optimizing your meals with a ${dietType} diet and incorporating localized ${cuisine} foods, you can easily sustain your energy and hit your wellness targets.`,
    issues: [
      {
        title: symptoms.includes("Fatigue") ? "Suspected Low Protein/Energy Sync" : "Sedentary Activity Risk",
        severity: "medium",
        category: "Energy & Lifestyle",
        description: symptoms.includes("Fatigue") 
          ? "Feeling fatigued may relate to erratic meal timings or low protein distribution throughout the day."
          : "Extended sitting blocks burn fewer calories and affect systemic metabolic rates. Try standing or stretching every 50 minutes."
      },
      {
        title: "Potential Hydration Gap",
        severity: "low",
        category: "Hydration",
        description: `Targeting a consistent ${waterLiters}L of pure water daily helps cellular functions, digestive motility, and nutrient transport.`
      },
      {
        title: "Micronutrient Risk",
        severity: "medium",
        category: "Micronutrients",
        description: `A ${dietType} diet requires careful planning of certain nutrients like Vitamin B12, Iron, or Vitamin D. Integrating diverse sources keeps your immune response peak.`
      }
    ],
    dietChart: {
      morning: "Warm lemon-water or herbal tea + 5 soaked almonds",
      breakfast: dietType === "Vegan" 
        ? "Oats porridge with soy milk, chia seeds, and fresh berries"
        : dietType === "Non Vegetarian"
          ? "Two boiled eggs or egg white omelette with whole wheat toast + green tea"
          : "Vegetable Upma / Poha / Idlis with light coconut chutney + 1 cup warm milk",
      midMorning: "A seasonal fresh fruit (Apple, Pear, or Papaya bowl) or coconut water",
      lunch: cuisine === "South Indian" 
        ? "Brown rice with mixed vegetable Sambar, Beetroot poriyal, and freshly set curd"
        : cuisine === "North Indian" || cuisine === "Indian"
          ? "Two multigrain chapatis with rich Dal Tadka, paneer bhurji, and a cucumber salad bowl"
          : "Quinoa salad with roasted chickpeas, steamed broccoli, and avocado-lemon dressing",
      eveningSnack: "Roasted makhana (lotus seeds) or roasted chana with a cup of green tea",
      dinner: "Light lentil soup, or vegetable clear broth + grilled tofu/chicken breast + stir-fried veggies",
      beforeBed: "Golden turmeric milk (or warm almond milk if vegan) for sleep recovery and muscle synthesis"
    },
    foodsToEatMore: [
      { food: "Leafy Greens (Spinach, Kale)", reason: "Abundant in natural iron, folate, and crucial dietary fiber.", benefit: "Boosts immune defense and natural detoxification." },
      { food: "Sprouted Lentils & Legumes", reason: "Rich in clean plant-based protein and prebiotic starch.", benefit: "Enhances muscle protein synthesis and supports digestive microbiome." },
      { food: "Chia and Flax Seeds", reason: "Excellent source of ALA omega-3 fatty acids and soluble gel fiber.", benefit: "Reduces systemic inflammation and maintains cardiovascular flexibility." }
    ],
    foodsToLimit: [
      { food: "Refined Wheat Flour (Maida)", reason: "High glycemic index, stripped of all dietary fiber and nutrition.", alternative: "Spelt flour, whole wheat, or almond meal." },
      { food: "Sugary Carbonated Beverages", reason: "Creates immediate glucose spikes and promotes ectopic liver fat.", alternative: "Infused water, mint-lemon water, or coconut water." },
      { food: "Ultra-processed Packaged Snacks", reason: "Loaded with hydrogenated trans-fats and synthetic preservatives.", alternative: "Home-baked kale chips or baked whole grains." }
    ],
    weeklyGoals: [
      `Drink ${waterLiters}L of water every single day`,
      "Log at least 8,000 steps daily using a tracker",
      "Dedicate 30 minutes to moderate stretching, walking, or gym daily",
      "Switch refined dinner carbs for a clean vegetable + protein bowl",
      "Secure 7 to 8 hours of deep restful sleep nightly"
    ]
  };
}

// -------------------------------------------------------------
// Endpoint: AI Nutrition Assessment & Meal Planner
// -------------------------------------------------------------
app.post("/api/gemini/analyze", async (req, res) => {
  try {
    const data = req.body;
    const ai = getGenAI();

    if (!ai) {
      // Return beautiful mock data if no key
      return res.json({
        success: true,
        data: generateMockResponse(data),
        source: "mock-fallback"
      });
    }

    // Prepare a meticulous, clinical, highly structured prompt to generate a JSON response matching the goal.
    const prompt = `
      You are NutriCheck AI, a world-class, premium clinical nutrition coach and lifestyle expert.
      A user has completed a detailed nutrition, lifestyle, and health assessment.
      Generate a comprehensive, evidence-backed health evaluation, calorie requirements, and customized meal plan based on their details.

      User Questionnaire Data:
      - Name: ${data.name}
      - Age: ${data.age}
      - Gender: ${data.gender}
      - Height: ${data.height} cm
      - Weight: ${data.weight} kg
      - Waist Circumference: ${data.waist} cm
      - Current Location: ${data.city || "Not specified"}, ${data.country || "Not specified"}
      - Occupation: ${data.occupation}
      - Lifestyle Status: ${data.lifestyle}
      - Health Goals: ${JSON.stringify(data.goals)}
      - Daily Activity: ${data.activity}
      - Exercises: ${JSON.stringify(data.exercises)}
      - Exercise Frequency: ${data.exerciseFreq} times/week
      - Sleep Duration: ${data.sleep} hours
      - Stress Level: ${data.stress}
      - Screen Time: ${data.screenTime} hours
      - Water Intake: ${data.water} glasses/day
      - Medical History: ${JSON.stringify(data.medical)}
      - Food Allergies: ${data.allergies}
      - Medicines Currently: ${data.medicines}
      - Family History: ${data.familyHistory}
      - Diet Type: ${data.dietType}
      - Preferred Cuisine: ${data.cuisine}
      - Smoking: ${data.smoking}, Alcohol: ${data.alcohol}, Soft Drinks: ${data.softDrinks}
      - Outside/Fast Food Frequency: ${data.outsideFood}
      - Current Symptoms: ${JSON.stringify(data.symptoms)}
      - Meal Timings: Breakfast: ${data.breakfastTiming}, Lunch: ${data.lunchTiming}, Dinner: ${data.dinnerTiming}
      - Snacks & Late-night eating: ${data.snacks}, Late-night: ${data.lateNight}
      - Fruit/Veggie/Milk intake levels: Fruits: ${data.fruitIntake}, Veggies: ${data.vegIntake}, Milk: ${data.milkIntake}
      - Protein consumption frequency: Paneer: ${data.paneerFreq}, Lentils: ${data.lentilsFreq}, Eggs: ${data.eggsFreq}, Chicken: ${data.chickenFreq}, Fish: ${data.fishFreq}
      - Sugar/Processed Food details: Sugar: ${data.sugarConsumption}, Sweets: ${data.sweetFreq}, Bakery: ${data.bakeryFreq}, Processed: ${data.processedFreq}

      Your task: Analyze this data clinically and return a JSON object containing the exact structure below. Be conservative, realistic, extremely personalized, and professional. Use local, practical, and highly accessible foods based on the preferred cuisine (${data.cuisine}) and diet type (${data.dietType}).
      For example, if the cuisine is "South Indian", recommend idli, dosa, sambar, ragi mudde, buttermilk, curry leaves. If "North Indian", recommend dal tadka, roti, paneer bhurji, chana, dahi. If "Mediterranean", recommend hummus, olive oil, Greek salad, lentils, etc.

      Ensure the JSON object has this structure:
      {
        "nutritionScore": number (0 to 100),
        "bmi": {
          "value": number (calculate exactly based on weight and height),
          "category": string ("Underweight", "Healthy", "Overweight", "Obese"),
          "description": string (clinical, reassuring explanation)
        },
        "calories": {
          "maintenance": number (integer calories, e.g. 2100),
          "weightLoss": number (integer, e.g. 1600),
          "weightGain": number (integer, e.g. 2500),
          "proteinGrams": number (integer, personalized based on body weight and activity level, usually 1.0 to 1.8g per kg body weight),
          "carbsGrams": number (integer, balanced carbs),
          "fatsGrams": number (integer, healthy fats),
          "fiberGrams": number (integer, usually 25 to 38g based on age and gender),
          "waterLiters": number (decimal, usually weight in kg * 0.033, customized based on user's current low water intake)
        },
        "summary": "Elegant and professional summary of the user's nutritional health, diet issues, and actionable path forward.",
        "issues": [
          {
            "title": "Short title of issue (e.g., Low Protein Intake, High Processed Food Intake, Acidity Risk, Sedentary Habits)",
            "severity": "high" | "medium" | "low",
            "category": "Macronutrients" | "Hydration" | "Lifestyle" | "Digestive Health" | "Micronutrients",
            "description": "Insightful clinical explanation of why this risk exists based on their inputs, and the biological impact."
          }
        ],
        "dietChart": {
          "morning": "Morning routine meal/drink",
          "breakfast": "Nutritious breakfast option aligned with diet, allergies, and cuisine preference",
          "midMorning": "Mid-morning snack",
          "lunch": "Substantial, balanced lunch option",
          "eveningSnack": "Healthy snack option",
          "dinner": "Lighter, easy-to-digest dinner option",
          "beforeBed": "Nighttime routine to support recovery or digestion"
        },
        "foodsToEatMore": [
          {
            "food": "Name of food (e.g. Sprouted Mung, Chia Seeds, Greek Yogurt)",
            "reason": "Clear nutritional reason to include it",
            "benefit": "Physiological benefit (e.g. improves muscle recovery, gut flora)"
          }
        ],
        "foodsToLimit": [
          {
            "food": "Name of food (e.g. White Sugar, Bakery Pastries, Sweetened Cola)",
            "reason": "Why it is detrimental for their health goals and medical symptoms",
            "alternative": "Healthy premium alternative"
          }
        ],
        "weeklyGoals": [
          "5 concrete, bite-sized weekly habit statements (e.g. Walk 8,000 steps daily, Drink 3L water, Limit tea to 1 cup)"
        ]
      }

      Keep recommendations clinically sound. Do not diagnose disease or prescribe drugs. Include the disclaimer in your analysis, but keep the outputs practical and actionable. Respond ONLY with the raw JSON string, do not include any markdown fences or additional explanation.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            nutritionScore: { type: Type.INTEGER },
            bmi: {
              type: Type.OBJECT,
              properties: {
                value: { type: Type.NUMBER },
                category: { type: Type.STRING },
                description: { type: Type.STRING }
              },
              required: ["value", "category", "description"]
            },
            calories: {
              type: Type.OBJECT,
              properties: {
                maintenance: { type: Type.INTEGER },
                weightLoss: { type: Type.INTEGER },
                weightGain: { type: Type.INTEGER },
                proteinGrams: { type: Type.INTEGER },
                carbsGrams: { type: Type.INTEGER },
                fatsGrams: { type: Type.INTEGER },
                fiberGrams: { type: Type.INTEGER },
                waterLiters: { type: Type.NUMBER }
              },
              required: ["maintenance", "weightLoss", "weightGain", "proteinGrams", "carbsGrams", "fatsGrams", "fiberGrams", "waterLiters"]
            },
            summary: { type: Type.STRING },
            issues: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  severity: { type: Type.STRING },
                  category: { type: Type.STRING },
                  description: { type: Type.STRING }
                },
                required: ["title", "severity", "category", "description"]
              }
            },
            dietChart: {
              type: Type.OBJECT,
              properties: {
                morning: { type: Type.STRING },
                breakfast: { type: Type.STRING },
                midMorning: { type: Type.STRING },
                lunch: { type: Type.STRING },
                eveningSnack: { type: Type.STRING },
                dinner: { type: Type.STRING },
                beforeBed: { type: Type.STRING }
              },
              required: ["morning", "breakfast", "midMorning", "lunch", "eveningSnack", "dinner", "beforeBed"]
            },
            foodsToEatMore: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  food: { type: Type.STRING },
                  reason: { type: Type.STRING },
                  benefit: { type: Type.STRING }
                },
                required: ["food", "reason", "benefit"]
              }
            },
            foodsToLimit: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  food: { type: Type.STRING },
                  reason: { type: Type.STRING },
                  alternative: { type: Type.STRING }
                },
                required: ["food", "reason", "alternative"]
              }
            },
            weeklyGoals: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["nutritionScore", "bmi", "calories", "summary", "issues", "dietChart", "foodsToEatMore", "foodsToLimit", "weeklyGoals"]
        }
      }
    });

    const parsedData = JSON.parse(response.text || "{}");
    res.json({
      success: true,
      data: parsedData,
      source: "gemini-api"
    });

  } catch (error: any) {
    console.error("Gemini Analysis Error:", error);
    res.status(500).json({
      success: false,
      message: error.message || "Failed to generate health assessment. Please try again."
    });
  }
});

// -------------------------------------------------------------
// Endpoint: AI Health Coach Chatbot
// -------------------------------------------------------------
app.post("/api/gemini/chat", async (req, res) => {
  try {
    const { history, message, userProfile } = req.body;
    const ai = getGenAI();

    const systemInstruction = `
      You are the NutriCheck AI Health Coach, an empathetic, highly professional nutrition expert, fitness coach, and wellness mentor.
      Your primary purpose is to help the user understand their nutrition choices, answer diet and health questions (e.g., about local ingredients, calorie planning, weight tracking, water reminders), and keep them motivated.
      
      User's Details:
      - Name: ${userProfile?.name || "Healthy Companion"}
      - Goals: ${JSON.stringify(userProfile?.goals || ["General Wellness"])}
      - Diet Preference: ${userProfile?.dietType || "Standard"}
      - Preferred Cuisine: ${userProfile?.cuisine || "General"}
      - Medical History: ${JSON.stringify(userProfile?.medical || [])}
      - BMI: ${userProfile?.bmi?.value || "N/A"} (${userProfile?.bmi?.category || "N/A"})
      - Daily Calorie Target: ${userProfile?.calories?.weightLoss || userProfile?.calories?.maintenance || "2000"} kcal
      
      Guidelines:
      - Be encouraging, positive, and medically conservative.
      - ALWAYS state clearly that you are an AI coach, and your answers are for educational purposes, not clinical diagnoses.
      - Never recommend prescription drugs or promise overnight fixes.
      - Recommend practical, locally available food items aligned with the user's cuisine preference (${userProfile?.cuisine || "General"}).
      - Keep answers visually structured, easy to digest with bullet points and bold headers. No markdown tables; keep text clean.
    `;

    if (!ai) {
      // Basic mock chatbot response if no api key is available
      const lowerMsg = message.toLowerCase();
      let responseText = `As your NutriCheck AI Coach, I'm happy to help you! (API Key is currently inactive, showing offline expert guide) \n\n`;
      
      if (lowerMsg.includes("rice")) {
        responseText += `Yes! You can absolutely enjoy rice in a balanced nutrition plan. 
- **Type**: Prefer brown rice, parboiled rice, or wild rice as they are rich in outer-husk fiber.
- **Portioning**: Limit rice to about 1/4 of your meal plate.
- **Pairing**: Always pair it with a rich source of protein (like clean lentils, paneer, eggs, or chicken) and abundant high-fiber vegetables. This prevents insulin spikes.`;
      } else if (lowerMsg.includes("snack")) {
        responseText += `Here are some premium, nutrient-dense snack recommendations based on a ${userProfile?.dietType || "healthy"} diet:
1. **Roasted Makhana or Chana**: High in soluble fibers and slow-release carbohydrates.
2. **Soaked Nuts & Seeds Mix**: Perfect source of healthy magnesium, zinc, and plant fats.
3. **Sprout Chaat**: Mix sprouted green mung with chopped onions, tomatoes, and lime juice for a low-calorie, high-protein treat.
4. **Greek Yogurt bowl**: Stir in some flax seeds and berries for protein + probiotics.`;
      } else if (lowerMsg.includes("breakfast")) {
        responseText += `The ultimate breakfast should establish metabolic stability for the rest of your day. Try this:
- **Vegan/Veg**: Ragi vegetable porridge or steel-cut oats topped with chia seeds, raw almonds, and fresh pomegranate.
- **High-Protein**: Scrambled egg whites or paneer bhurji stuffed into a multigrain pocket bread with avocado slices.
- **Traditional**: Steamed rice-and-lentil idlis paired with healthy vegetable-packed sambar.`;
      } else if (lowerMsg.includes("belly fat") || lowerMsg.includes("lose weight")) {
        responseText += `Losing abdominal or visceral fat is a systemic process driven by a persistent, safe caloric deficit and hormonal management:
1. **Focus on Protein**: Consuming adequate protein (${userProfile?.calories?.proteinGrams || 70}g daily) raises your resting metabolic rate and controls hunger.
2. **Hydration First**: Aim for ${userProfile?.calories?.waterLiters || 2.5}L water. Thirst is often misread by our brain as sugar cravings.
3. **Resistive/Interval Exercise**: Incorporate structured walking (8k+ steps) paired with 2-3 weekly resistance training sessions.
4. **Deep Sleep Recovery**: Elevated cortisol from sleep deprivation triggers your liver to deposit visceral fat in the lower torso.`;
      } else {
        responseText += `That is a great wellness question! To support your goal of **${(userProfile?.goals || []).join(", ") || "Active Health"}**:
- Ensure you distribute your protein targets across your breakfast, lunch, and dinner.
- Emphasize whole, single-ingredient foods rather than processed boxed items.
- Focus on regular daily habits, like walking 30 minutes and tracking water intake.
- Feel free to ask more specific questions about dietary fibers, local food options, or habit consistency!`;
      }
      return res.json({ success: true, text: responseText });
    }

    // Call the real Gemini model
    const chat = ai.chats.create({
      model: "gemini-3.5-flash",
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    // Format previous history into gemini chat format if required
    // Wait, chat.sendMessage expects a single message and manages history, but since we recreate the chat on each stateless request,
    // we can pass history in the chat initialization or simply inject previous turns as a prompt.
    // Recreating chat history:
    let historyPrompt = "";
    if (history && history.length > 0) {
      historyPrompt = "Here is the conversation history so far for context:\n";
      history.forEach((h: any) => {
        historyPrompt += `${h.role === "user" ? "User" : "Coach"}: ${h.text}\n`;
      });
      historyPrompt += "\nNow respond to the following question:\n";
    }

    const finalMessage = `${historyPrompt}User Question: ${message}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: finalMessage,
      config: {
        systemInstruction,
        temperature: 0.7
      }
    });

    res.json({
      success: true,
      text: response.text || "I am here to guide your nutritional wellness journey! How can I assist today?"
    });

  } catch (error: any) {
    console.error("Gemini Chat Error:", error);
    res.status(500).json({
      success: false,
      message: "Chat failed to connect. Let's try again in a moment."
    });
  }
});

// -------------------------------------------------------------
// Vite Dev Server / Static Files Serving Middleware Setup
// -------------------------------------------------------------
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[NutriCheck AI] Full-stack server running on http://localhost:${PORT}`);
  });
}

startServer();
