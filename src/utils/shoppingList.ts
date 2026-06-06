import type { Ingredient, PantryItem, Recipe, ShoppingListItem } from "@/types";

function normaliseName(name: string) {
  return name.trim().toLowerCase();
}

function makeShoppingId(name: string) {
  return normaliseName(name).replace(/\s+/g, "-");
}

export function generateShoppingList(selectedRecipes: Recipe[], pantry: PantryItem[]): ShoppingListItem[] {
  const requiredMap = new Map<string, Ingredient>();

  selectedRecipes.forEach((recipe) => {
    recipe.ingredients.forEach((ingredient) => {
      const key = normaliseName(ingredient.name);
      const existing = requiredMap.get(key);

      if (existing && existing.unit === ingredient.unit) {
        requiredMap.set(key, {
          ...existing,
          quantity: existing.quantity + ingredient.quantity
        });
      } else if (!existing) {
        requiredMap.set(key, { ...ingredient });
      }
    });
  });

  const pantryMap = new Map<string, PantryItem>();
  pantry
    .filter((item) => item.expiryStatus !== "Expired")
    .forEach((item) => {
      pantryMap.set(normaliseName(item.name), item);
    });

  return Array.from(requiredMap.values())
    .map((ingredient) => {
      const pantryItem = pantryMap.get(normaliseName(ingredient.name));
      const availableQuantity = pantryItem?.unit === ingredient.unit ? pantryItem.quantity : 0;
      const missingQuantity = Math.max(ingredient.quantity - availableQuantity, 0);

      return {
        id: makeShoppingId(ingredient.name),
        name: ingredient.name,
        quantity: Number(missingQuantity.toFixed(2)),
        unit: ingredient.unit,
        category: ingredient.category,
        purchased: false
      };
    })
    .filter((item) => item.quantity > 0);
}
