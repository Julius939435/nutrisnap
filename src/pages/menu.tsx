import { useEffect, useMemo, useState } from "react";
import Button from "@/components/Button";
import Card from "@/components/Card";
import DisclaimerBox from "@/components/DisclaimerBox";
import Layout from "@/components/Layout";
import NutritionSummary from "@/components/NutritionSummary";
import RecipeCard from "@/components/RecipeCard";
import { recipes } from "@/data/recipes";
import styles from "@/styles/Menu.module.css";
import type { Recipe, WeeklyMenuItem } from "@/types";
import { getWeeklyMenu, saveWeeklyMenu } from "@/utils/storage";

function findSelectedRecipes(menu: WeeklyMenuItem[]) {
  return menu
    .map((item) => recipes.find((recipe) => recipe.id === item.recipeId))
    .filter((recipe): recipe is Recipe => Boolean(recipe));
}

export default function MenuPage() {
  const [weeklyMenu, setWeeklyMenu] = useState<WeeklyMenuItem[]>([]);

  useEffect(() => {
    setWeeklyMenu(getWeeklyMenu());
  }, []);

  const selectedRecipes = useMemo(() => findSelectedRecipes(weeklyMenu), [weeklyMenu]);

  const totals = selectedRecipes.reduce(
    (total, recipe) => ({
      calories: total.calories + recipe.calories,
      protein: total.protein + recipe.protein,
      carbs: total.carbs + recipe.carbs,
      fat: total.fat + recipe.fat
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 }
  );

  function removeMeal(recipeId: string) {
    const nextMenu = weeklyMenu.filter((item) => item.recipeId !== recipeId);
    setWeeklyMenu(nextMenu);
    saveWeeklyMenu(nextMenu);
  }

  function clearMenu() {
    setWeeklyMenu([]);
    saveWeeklyMenu([]);
  }

  return (
    <Layout title="NutriSnap | Weekly Menu">
      <div className="page-shell">
        <h1 className="page-title">Weekly Menu</h1>
        <p className="page-lead">
          Review selected meals and nutrition totals. The user remains in control: AI provides suggestions
          rather than forcing a strict plan.
        </p>

        <Card className={styles.controlNote}>
          <div className="actions">
            <Button href="/recipes" variant="secondary">
              Add more recipes
            </Button>
            <Button disabled={selectedRecipes.length === 0} onClick={clearMenu} variant="danger">
              Clear weekly menu
            </Button>
            <Button href="/shopping-list">Generate shopping list</Button>
          </div>
        </Card>

        <div className={styles.summaryGrid}>
          <Card compact>
            <span className="muted">Selected meals</span>
            <h2>{selectedRecipes.length}</h2>
          </Card>
          <Card compact>
            <span className="muted">Total calories</span>
            <h2>{totals.calories}</h2>
          </Card>
          <Card compact>
            <span className="muted">Protein</span>
            <h2>{totals.protein}g</h2>
          </Card>
          <Card compact>
            <span className="muted">Carbs</span>
            <h2>{totals.carbs}g</h2>
          </Card>
          <Card compact>
            <span className="muted">Fat</span>
            <h2>{totals.fat}g</h2>
          </Card>
        </div>

        {selectedRecipes.length > 0 ? (
          <>
            <Card className={styles.controlNote}>
              <NutritionSummary
                calories={totals.calories}
                carbs={totals.carbs}
                fat={totals.fat}
                note="Totals are summed across selected meals, not a full clinical diet plan."
                protein={totals.protein}
                title="Selected meal nutrition totals"
              />
            </Card>
            <div className={styles.recipeList}>
              {selectedRecipes.map((recipe) => (
                <RecipeCard
                  isInMenu
                  key={recipe.id}
                  onRemove={removeMeal}
                  recipe={recipe}
                />
              ))}
            </div>
          </>
        ) : (
          <div className="empty-state">
            No recipes selected yet. Visit recommendations and add meals to the weekly menu.
          </div>
        )}

        <div style={{ marginTop: 18 }}>
          <DisclaimerBox />
        </div>
      </div>
    </Layout>
  );
}
