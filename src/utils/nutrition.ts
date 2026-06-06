import type { NutritionTarget, UserProfile } from "@/types";

const activityMultipliers = {
  Low: 1.35,
  Moderate: 1.55,
  High: 1.75
};

export function calculateNutritionTargets(profile: UserProfile): NutritionTarget {
  const weight = Math.max(profile.weightKg, 1);
  const height = Math.max(profile.heightCm, 1);
  const age = Math.max(profile.age, 1);

  // This simple Mifflin-St Jeor style estimate is for product demonstration only.
  // It is not medical advice and should not be treated as a dietary prescription.
  const genderAdjustment = profile.gender === "Female" ? -161 : 5;
  const bmr = 10 * weight + 6.25 * height - 5 * age + genderAdjustment;
  const maintenanceCalories = bmr * activityMultipliers[profile.activityLevel];

  let calories = maintenanceCalories;

  if (profile.healthGoal === "Fat loss") {
    calories *= 0.88;
  }

  if (profile.healthGoal === "Muscle gain") {
    calories *= 1.12;
  }

  const proteinMultiplier =
    profile.healthGoal === "Muscle gain" || profile.dietaryPreference === "High protein" ? 1.8 : 1.4;
  const protein = weight * proteinMultiplier;
  const fat = (calories * 0.28) / 9;
  const carbs = Math.max((calories - protein * 4 - fat * 9) / 4, 0);

  return {
    calories: Math.round(calories),
    protein: Math.round(protein),
    carbs: Math.round(carbs),
    fat: Math.round(fat)
  };
}
