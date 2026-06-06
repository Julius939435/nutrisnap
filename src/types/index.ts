export type HealthGoal = "Fat loss" | "Muscle gain" | "Maintain weight" | "Balanced health";

export type DietaryPreference =
  | "None"
  | "Vegetarian"
  | "High protein"
  | "Low carb"
  | "Budget friendly";

export type ActivityLevel = "Low" | "Moderate" | "High";

export type ExpiryStatus = "Fresh" | "Use soon" | "Expired";

export type IngredientCategory = "Protein" | "Carbs" | "Vegetables" | "Fruit" | "Dairy" | "Other";

export type Gender = "Female" | "Male" | "Non-binary" | "Prefer not to say";

export type PreferredCookingTime = "Under 15 minutes" | "15-30 minutes" | "30-60 minutes";

export type Difficulty = "Easy" | "Medium";

export interface UserProfile {
  name: string;
  age: number;
  gender: Gender;
  heightCm: number;
  weightKg: number;
  activityLevel: ActivityLevel;
  healthGoal: HealthGoal;
  dietaryPreference: DietaryPreference;
  allergies: string;
  preferredCookingTime: PreferredCookingTime;
}

export interface NutritionTarget {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}

export interface Ingredient {
  name: string;
  quantity: number;
  unit: string;
  category: IngredientCategory;
}

export interface PantryItem extends Ingredient {
  id: string;
  expiryStatus: ExpiryStatus;
}

export interface Recipe {
  id: string;
  name: string;
  cookingTimeMinutes: number;
  difficulty: Difficulty;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  ingredients: Ingredient[];
  goals: HealthGoal[];
  dietaryPreferences: DietaryPreference[];
  budgetFriendly: boolean;
  summary: string;
}

export interface WeeklyMenuItem {
  recipeId: string;
  addedAt: string;
}

export interface ShoppingListItem extends Ingredient {
  id: string;
  purchased: boolean;
}

export interface RecommendationResult {
  score: number;
  availableIngredients: Ingredient[];
  missingIngredients: Ingredient[];
  reasons: string[];
}
