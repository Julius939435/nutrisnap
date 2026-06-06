import type { Recipe, RecommendationResult } from "@/types";
import Button from "@/components/Button";
import Card from "@/components/Card";

interface RecipeCardProps {
  isInMenu?: boolean;
  onAdd?: (recipeId: string) => void;
  onRemove?: (recipeId: string) => void;
  recipe: Recipe;
  recommendation?: RecommendationResult;
}

function formatIngredient(name: string, quantity: number, unit: string) {
  return `${name} (${quantity} ${unit})`;
}

export default function RecipeCard({
  isInMenu = false,
  onAdd,
  onRemove,
  recipe,
  recommendation
}: RecipeCardProps) {
  const hasRecommendation = Boolean(recommendation);
  const available = recommendation?.availableIngredients ?? [];
  const missing = recommendation?.missingIngredients ?? [];
  const reasons = recommendation?.reasons ?? [recipe.summary];

  return (
    <Card className="recipe-card">
      <div className="recipe-header">
        <div>
          <h2 className="recipe-title">{recipe.name}</h2>
          <p className="muted">
            {recipe.cookingTimeMinutes} min · {recipe.difficulty} · {recipe.summary}
          </p>
        </div>
        {recommendation ? <div className="score">{recommendation.score}</div> : null}
      </div>

      <div className="macro-row" aria-label="Nutrition information">
        <div className="macro">
          <strong>{recipe.calories}</strong>
          Calories
        </div>
        <div className="macro">
          <strong>{recipe.protein}g</strong>
          Protein
        </div>
        <div className="macro">
          <strong>{recipe.carbs}g</strong>
          Carbs
        </div>
        <div className="macro">
          <strong>{recipe.fat}g</strong>
          Fat
        </div>
      </div>

      <div>
        <strong>Required ingredients</strong>
        <ul className="ingredient-list">
          {recipe.ingredients.map((ingredient) => (
            <li key={`${recipe.id}-${ingredient.name}`}>
              {formatIngredient(ingredient.name, ingredient.quantity, ingredient.unit)}
            </li>
          ))}
        </ul>
      </div>

      {hasRecommendation ? (
        <div className="ingredient-columns">
          <div>
            <strong>Available from pantry</strong>
            {available.length > 0 ? (
              <ul className="ingredient-list">
                {available.map((ingredient) => (
                  <li key={`available-${recipe.id}-${ingredient.name}`}>{ingredient.name}</li>
                ))}
              </ul>
            ) : (
              <p className="muted">No available ingredients detected yet.</p>
            )}
          </div>
          <div>
            <strong>Missing ingredients</strong>
            {missing.length > 0 ? (
              <ul className="ingredient-list">
                {missing.map((ingredient) => (
                  <li key={`missing-${recipe.id}-${ingredient.name}`}>{ingredient.name}</li>
                ))}
              </ul>
            ) : (
              <p className="muted">None detected.</p>
            )}
          </div>
        </div>
      ) : null}

      <div>
        <strong>Recommendation explanation</strong>
        <ul className="reason-list">
          {reasons.map((reason) => (
            <li key={reason}>{reason}</li>
          ))}
        </ul>
      </div>

      {onAdd || onRemove ? (
        <div className="actions">
          {isInMenu ? (
            <Button onClick={() => onRemove?.(recipe.id)} variant="danger">
              Remove from weekly menu
            </Button>
          ) : (
            <Button onClick={() => onAdd?.(recipe.id)}>Add to weekly menu</Button>
          )}
        </div>
      ) : null}
    </Card>
  );
}
