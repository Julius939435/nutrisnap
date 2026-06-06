import { useEffect, useMemo, useState } from "react";
import Button from "@/components/Button";
import Card from "@/components/Card";
import DisclaimerBox from "@/components/DisclaimerBox";
import Layout from "@/components/Layout";
import RecipeCard from "@/components/RecipeCard";
import { recipes } from "@/data/recipes";
import styles from "@/styles/Recipes.module.css";
import type { DietaryPreference, HealthGoal, PantryItem, UserProfile, WeeklyMenuItem } from "@/types";
import { calculateRecipeMatch } from "@/utils/recommendation";
import { getPantry, getProfile, getWeeklyMenu, saveWeeklyMenu } from "@/utils/storage";

type GoalFilter = HealthGoal | "All goals";
type DietFilter = DietaryPreference | "All preferences";

const defaultProfile: UserProfile = {
  name: "",
  age: 25,
  gender: "Prefer not to say",
  heightCm: 170,
  weightKg: 70,
  activityLevel: "Moderate",
  healthGoal: "Balanced health",
  dietaryPreference: "None",
  allergies: "",
  preferredCookingTime: "15-30 minutes"
};

const goalFilters: GoalFilter[] = [
  "All goals",
  "Fat loss",
  "Muscle gain",
  "Maintain weight",
  "Balanced health"
];
const dietFilters: DietFilter[] = [
  "All preferences",
  "None",
  "Vegetarian",
  "High protein",
  "Low carb",
  "Budget friendly"
];

export default function RecipesPage() {
  const [profile, setProfile] = useState<UserProfile>(defaultProfile);
  const [hasProfile, setHasProfile] = useState(false);
  const [pantry, setPantry] = useState<PantryItem[]>([]);
  const [weeklyMenu, setWeeklyMenu] = useState<WeeklyMenuItem[]>([]);
  const [goalFilter, setGoalFilter] = useState<GoalFilter>("All goals");
  const [dietFilter, setDietFilter] = useState<DietFilter>("All preferences");

  useEffect(() => {
    const storedProfile = getProfile();
    setHasProfile(Boolean(storedProfile));
    setProfile(storedProfile ?? defaultProfile);
    setPantry(getPantry());
    setWeeklyMenu(getWeeklyMenu());
  }, []);

  const scoredRecipes = useMemo(() => {
    return recipes
      .filter((recipe) => goalFilter === "All goals" || recipe.goals.includes(goalFilter))
      .filter(
        (recipe) =>
          dietFilter === "All preferences" ||
          dietFilter === "None" ||
          recipe.dietaryPreferences.includes(dietFilter)
      )
      .map((recipe) => ({
        recipe,
        recommendation: calculateRecipeMatch(recipe, pantry, profile)
      }))
      .sort((a, b) => b.recommendation.score - a.recommendation.score);
  }, [dietFilter, goalFilter, pantry, profile]);

  function addToMenu(recipeId: string) {
    if (weeklyMenu.some((item) => item.recipeId === recipeId)) {
      return;
    }

    const nextMenu = [...weeklyMenu, { recipeId, addedAt: new Date().toISOString() }];
    setWeeklyMenu(nextMenu);
    saveWeeklyMenu(nextMenu);
  }

  function removeFromMenu(recipeId: string) {
    const nextMenu = weeklyMenu.filter((item) => item.recipeId !== recipeId);
    setWeeklyMenu(nextMenu);
    saveWeeklyMenu(nextMenu);
  }

  return (
    <Layout title="NutriSnap | Recipe Recommendations">
      <div className="page-shell">
        <h1 className="page-title">AI-Style Recipe Recommendations</h1>
        <p className="page-lead">
          NutriSnap ranks recipes using pantry match, health goal, dietary preference, cooking time,
          use-soon ingredients, and affordability. The score is intentionally transparent for presentation.
        </p>

        <Card className={styles.note}>
          <strong>Prototype note</strong>
          <p className="muted">
            This recommendation score is a simplified prototype. A real system would require model training,
            testing, validation, and ongoing monitoring.
          </p>
          {!hasProfile ? (
            <div className="actions">
              <span className="badge warning">Using default profile until setup is saved</span>
              <Button href="/profile" variant="secondary">
                Set up profile
              </Button>
            </div>
          ) : null}
        </Card>

        <div className={styles.toolbar}>
          <div className="field">
            <label htmlFor="goal-filter">Filter by goal</label>
            <select
              id="goal-filter"
              onChange={(event) => setGoalFilter(event.target.value as GoalFilter)}
              value={goalFilter}
            >
              {goalFilters.map((goal) => (
                <option key={goal}>{goal}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="diet-filter">Filter by dietary preference</label>
            <select
              id="diet-filter"
              onChange={(event) => setDietFilter(event.target.value as DietFilter)}
              value={dietFilter}
            >
              {dietFilters.map((preference) => (
                <option key={preference}>{preference}</option>
              ))}
            </select>
          </div>
          <div className="actions">
            <Button href="/menu" variant="secondary">
              View weekly menu ({weeklyMenu.length})
            </Button>
          </div>
        </div>

        {pantry.length === 0 ? (
          <Card className={styles.note}>
            <h2 className="section-title">No saved pantry yet</h2>
            <p className="muted">
              Recommendations still work, but pantry match will be low until you run the mock scan or add
              ingredients manually.
            </p>
            <Button href="/pantry" variant="secondary">
              Go to pantry scan
            </Button>
          </Card>
        ) : null}

        <div className={styles.recipeGrid}>
          {scoredRecipes.map(({ recipe, recommendation }) => (
            <RecipeCard
              isInMenu={weeklyMenu.some((item) => item.recipeId === recipe.id)}
              key={recipe.id}
              onAdd={addToMenu}
              onRemove={removeFromMenu}
              recipe={recipe}
              recommendation={recommendation}
            />
          ))}
        </div>

        <div style={{ marginTop: 18 }}>
          <DisclaimerBox />
        </div>
      </div>
    </Layout>
  );
}
