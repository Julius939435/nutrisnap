import type {
  Ingredient,
  PantryItem,
  PreferredCookingTime,
  Recipe,
  RecommendationResult,
  UserProfile
} from "@/types";

function normaliseName(name: string) {
  return name.trim().toLowerCase();
}

function maxCookingMinutes(preference: PreferredCookingTime) {
  if (preference === "Under 15 minutes") {
    return 15;
  }

  if (preference === "15-30 minutes") {
    return 30;
  }

  return 60;
}

function isIngredientAvailable(ingredient: Ingredient, pantry: PantryItem[]) {
  const match = pantry.find(
    (item) => normaliseName(item.name) === normaliseName(ingredient.name) && item.expiryStatus !== "Expired"
  );

  return Boolean(match && match.quantity > 0);
}

export function calculateRecipeMatch(
  recipe: Recipe,
  pantry: PantryItem[],
  profile: UserProfile
): RecommendationResult {
  const availableIngredients = recipe.ingredients.filter((ingredient) =>
    isIngredientAvailable(ingredient, pantry)
  );
  const missingIngredients = recipe.ingredients.filter(
    (ingredient) => !isIngredientAvailable(ingredient, pantry)
  );
  const reasons: string[] = [];

  const pantryMatchRatio = availableIngredients.length / recipe.ingredients.length;
  let score = pantryMatchRatio * 40;

  if (availableIngredients.length > 0) {
    reasons.push(`Uses ${availableIngredients.length} ingredient(s) already in your pantry.`);
  }

  if (recipe.goals.includes(profile.healthGoal)) {
    score += 20;
    reasons.push(`Fits the selected goal: ${profile.healthGoal}.`);
  } else if (profile.healthGoal === "Balanced health" || recipe.goals.includes("Balanced health")) {
    score += 10;
    reasons.push("Partly supports a balanced nutrition goal.");
  }

  if (profile.dietaryPreference === "None") {
    score += 10;
    reasons.push("No dietary restriction selected, so this recipe remains flexible.");
  } else if (recipe.dietaryPreferences.includes(profile.dietaryPreference)) {
    score += 15;
    reasons.push(`Matches the ${profile.dietaryPreference.toLowerCase()} preference.`);
  } else if (profile.dietaryPreference === "High protein" && recipe.protein >= 30) {
    score += 12;
    reasons.push("Provides a strong protein amount.");
  } else if (profile.dietaryPreference === "Low carb" && recipe.carbs <= 35) {
    score += 12;
    reasons.push("Keeps carbohydrates relatively low.");
  }

  if (recipe.cookingTimeMinutes <= maxCookingMinutes(profile.preferredCookingTime)) {
    score += 10;
    reasons.push("Fits the preferred cooking time.");
  } else {
    score += 3;
    reasons.push("Takes longer than the preferred cooking time.");
  }

  const useSoonMatches = recipe.ingredients.filter((ingredient) =>
    pantry.some(
      (item) =>
        item.expiryStatus === "Use soon" && normaliseName(item.name) === normaliseName(ingredient.name)
    )
  );

  if (useSoonMatches.length > 0) {
    score += Math.min(10, useSoonMatches.length * 5);
    reasons.push("Prioritises ingredient(s) marked as use soon.");
  }

  if (profile.dietaryPreference === "Budget friendly" && recipe.budgetFriendly) {
    score += 5;
    reasons.push("Keeps affordability in mind.");
  } else if (recipe.budgetFriendly) {
    score += 3;
  }

  if (missingIngredients.length > 0) {
    reasons.push(`${missingIngredients.length} ingredient(s) would need to be purchased.`);
  } else {
    reasons.push("No missing ingredients detected from the current pantry.");
  }

  return {
    score: Math.min(100, Math.round(score)),
    availableIngredients,
    missingIngredients,
    reasons
  };
}
