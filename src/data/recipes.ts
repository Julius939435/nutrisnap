import type { Recipe } from "@/types";

export const recipes: Recipe[] = [
  {
    id: "chicken-rice-bowl",
    name: "High Protein Chicken Rice Bowl",
    cookingTimeMinutes: 30,
    difficulty: "Easy",
    calories: 620,
    protein: 48,
    carbs: 64,
    fat: 16,
    goals: ["Fat loss", "Muscle gain", "Maintain weight"],
    dietaryPreferences: ["High protein", "Budget friendly"],
    budgetFriendly: true,
    summary: "A simple meal prep bowl that uses lean protein, rice, and vegetables.",
    ingredients: [
      { name: "Chicken breast", quantity: 200, unit: "g", category: "Protein" },
      { name: "Rice", quantity: 1, unit: "cup", category: "Carbs" },
      { name: "Broccoli", quantity: 1, unit: "serve", category: "Vegetables" },
      { name: "Soy sauce", quantity: 1, unit: "tbsp", category: "Other" }
    ]
  },
  {
    id: "salmon-broccoli-prep",
    name: "Salmon Broccoli Meal Prep",
    cookingTimeMinutes: 35,
    difficulty: "Medium",
    calories: 590,
    protein: 42,
    carbs: 38,
    fat: 26,
    goals: ["Balanced health", "Maintain weight", "Muscle gain"],
    dietaryPreferences: ["High protein", "Low carb"],
    budgetFriendly: false,
    summary: "Omega-rich salmon with vegetables and a moderate carb serving.",
    ingredients: [
      { name: "Salmon", quantity: 1, unit: "fillet", category: "Protein" },
      { name: "Broccoli", quantity: 1, unit: "serve", category: "Vegetables" },
      { name: "Sweet potato", quantity: 1, unit: "piece", category: "Carbs" },
      { name: "Lemon", quantity: 1, unit: "piece", category: "Fruit" }
    ]
  },
  {
    id: "tofu-stir-fry",
    name: "Tofu Vegetable Stir Fry",
    cookingTimeMinutes: 25,
    difficulty: "Easy",
    calories: 480,
    protein: 28,
    carbs: 52,
    fat: 18,
    goals: ["Balanced health", "Maintain weight", "Fat loss"],
    dietaryPreferences: ["Vegetarian", "Budget friendly"],
    budgetFriendly: true,
    summary: "A vegetarian stir fry that works well with pantry vegetables.",
    ingredients: [
      { name: "Tofu", quantity: 200, unit: "g", category: "Protein" },
      { name: "Rice", quantity: 1, unit: "cup", category: "Carbs" },
      { name: "Broccoli", quantity: 1, unit: "serve", category: "Vegetables" },
      { name: "Capsicum", quantity: 1, unit: "piece", category: "Vegetables" }
    ]
  },
  {
    id: "yogurt-banana-bowl",
    name: "Greek Yogurt Banana Bowl",
    cookingTimeMinutes: 8,
    difficulty: "Easy",
    calories: 410,
    protein: 31,
    carbs: 55,
    fat: 7,
    goals: ["Fat loss", "Balanced health", "Maintain weight"],
    dietaryPreferences: ["High protein", "Vegetarian", "Budget friendly"],
    budgetFriendly: true,
    summary: "A quick breakfast or snack using high-protein dairy and fruit.",
    ingredients: [
      { name: "Greek yogurt", quantity: 250, unit: "g", category: "Dairy" },
      { name: "Banana", quantity: 1, unit: "piece", category: "Fruit" },
      { name: "Oats", quantity: 0.5, unit: "cup", category: "Carbs" },
      { name: "Honey", quantity: 1, unit: "tsp", category: "Other" }
    ]
  },
  {
    id: "egg-fried-rice",
    name: "Egg Fried Rice",
    cookingTimeMinutes: 20,
    difficulty: "Easy",
    calories: 540,
    protein: 25,
    carbs: 68,
    fat: 18,
    goals: ["Maintain weight", "Balanced health"],
    dietaryPreferences: ["Vegetarian", "Budget friendly"],
    budgetFriendly: true,
    summary: "A quick way to use rice, eggs, and vegetables already at home.",
    ingredients: [
      { name: "Eggs", quantity: 2, unit: "pieces", category: "Protein" },
      { name: "Rice", quantity: 1, unit: "cup", category: "Carbs" },
      { name: "Spinach", quantity: 1, unit: "handful", category: "Vegetables" },
      { name: "Soy sauce", quantity: 1, unit: "tbsp", category: "Other" }
    ]
  },
  {
    id: "low-carb-chicken-salad",
    name: "Low Carb Chicken Salad",
    cookingTimeMinutes: 18,
    difficulty: "Easy",
    calories: 430,
    protein: 45,
    carbs: 16,
    fat: 18,
    goals: ["Fat loss", "Balanced health"],
    dietaryPreferences: ["High protein", "Low carb"],
    budgetFriendly: false,
    summary: "A lower-carbohydrate option with lean protein and greens.",
    ingredients: [
      { name: "Chicken breast", quantity: 180, unit: "g", category: "Protein" },
      { name: "Spinach", quantity: 1, unit: "bag", category: "Vegetables" },
      { name: "Avocado", quantity: 0.5, unit: "piece", category: "Fruit" },
      { name: "Greek yogurt", quantity: 80, unit: "g", category: "Dairy" }
    ]
  },
  {
    id: "vegetarian-tofu-rice",
    name: "Vegetarian Tofu Rice Bowl",
    cookingTimeMinutes: 28,
    difficulty: "Easy",
    calories: 560,
    protein: 30,
    carbs: 76,
    fat: 14,
    goals: ["Balanced health", "Maintain weight", "Muscle gain"],
    dietaryPreferences: ["Vegetarian", "Budget friendly"],
    budgetFriendly: true,
    summary: "A filling plant-forward bowl for vegetarian meal planning.",
    ingredients: [
      { name: "Tofu", quantity: 250, unit: "g", category: "Protein" },
      { name: "Rice", quantity: 1, unit: "cup", category: "Carbs" },
      { name: "Spinach", quantity: 1, unit: "handful", category: "Vegetables" },
      { name: "Carrot", quantity: 1, unit: "piece", category: "Vegetables" }
    ]
  },
  {
    id: "protein-breakfast-plate",
    name: "Protein Breakfast Plate",
    cookingTimeMinutes: 14,
    difficulty: "Easy",
    calories: 460,
    protein: 36,
    carbs: 34,
    fat: 20,
    goals: ["Muscle gain", "Fat loss", "Maintain weight"],
    dietaryPreferences: ["High protein", "Vegetarian"],
    budgetFriendly: true,
    summary: "A fast breakfast plate with eggs, yogurt, and fruit.",
    ingredients: [
      { name: "Eggs", quantity: 2, unit: "pieces", category: "Protein" },
      { name: "Greek yogurt", quantity: 150, unit: "g", category: "Dairy" },
      { name: "Banana", quantity: 1, unit: "piece", category: "Fruit" },
      { name: "Spinach", quantity: 1, unit: "handful", category: "Vegetables" }
    ]
  },
  {
    id: "budget-tuna-rice",
    name: "Budget Tuna Rice Bowl",
    cookingTimeMinutes: 12,
    difficulty: "Easy",
    calories: 510,
    protein: 38,
    carbs: 66,
    fat: 9,
    goals: ["Fat loss", "Maintain weight", "Muscle gain"],
    dietaryPreferences: ["High protein", "Budget friendly"],
    budgetFriendly: true,
    summary: "A low-cost pantry meal with strong protein value.",
    ingredients: [
      { name: "Tuna", quantity: 1, unit: "can", category: "Protein" },
      { name: "Rice", quantity: 1, unit: "cup", category: "Carbs" },
      { name: "Spinach", quantity: 1, unit: "handful", category: "Vegetables" },
      { name: "Corn", quantity: 0.5, unit: "cup", category: "Vegetables" }
    ]
  },
  {
    id: "sweet-potato-chicken",
    name: "Sweet Potato Chicken Plate",
    cookingTimeMinutes: 40,
    difficulty: "Medium",
    calories: 650,
    protein: 46,
    carbs: 72,
    fat: 16,
    goals: ["Muscle gain", "Balanced health", "Maintain weight"],
    dietaryPreferences: ["High protein", "Budget friendly"],
    budgetFriendly: true,
    summary: "A balanced plate using lean protein and slow-release carbohydrates.",
    ingredients: [
      { name: "Chicken breast", quantity: 220, unit: "g", category: "Protein" },
      { name: "Sweet potato", quantity: 2, unit: "pieces", category: "Carbs" },
      { name: "Broccoli", quantity: 1, unit: "serve", category: "Vegetables" },
      { name: "Olive oil", quantity: 1, unit: "tbsp", category: "Other" }
    ]
  }
];
