import { useEffect, useMemo, useState } from "react";
import Button from "@/components/Button";
import Card from "@/components/Card";
import DisclaimerBox from "@/components/DisclaimerBox";
import Layout from "@/components/Layout";
import ShoppingListGroup from "@/components/ShoppingListGroup";
import { recipes } from "@/data/recipes";
import styles from "@/styles/ShoppingList.module.css";
import type { IngredientCategory, Recipe, ShoppingListItem, WeeklyMenuItem } from "@/types";
import { generateShoppingList } from "@/utils/shoppingList";
import {
  getPantry,
  getPurchasedShoppingItemIds,
  getWeeklyMenu,
  savePurchasedShoppingItemIds
} from "@/utils/storage";

const categories: IngredientCategory[] = ["Protein", "Carbs", "Vegetables", "Fruit", "Dairy", "Other"];

function selectedRecipesFromMenu(menu: WeeklyMenuItem[]) {
  return menu
    .map((item) => recipes.find((recipe) => recipe.id === item.recipeId))
    .filter((recipe): recipe is Recipe => Boolean(recipe));
}

export default function ShoppingListPage() {
  const [shoppingItems, setShoppingItems] = useState<ShoppingListItem[]>([]);
  const [selectedCount, setSelectedCount] = useState(0);

  useEffect(() => {
    const selectedRecipes = selectedRecipesFromMenu(getWeeklyMenu());
    const purchasedIds = getPurchasedShoppingItemIds();
    const generatedItems = generateShoppingList(selectedRecipes, getPantry()).map((item) => ({
      ...item,
      purchased: purchasedIds.includes(item.id)
    }));

    setShoppingItems(generatedItems);
    setSelectedCount(selectedRecipes.length);
  }, []);

  const groupedItems = useMemo(() => {
    return categories.map((category) => ({
      category,
      items: shoppingItems.filter((item) => item.category === category)
    }));
  }, [shoppingItems]);

  const purchasedCount = shoppingItems.filter((item) => item.purchased).length;

  function togglePurchased(id: string) {
    const nextItems = shoppingItems.map((item) =>
      item.id === id ? { ...item, purchased: !item.purchased } : item
    );
    setShoppingItems(nextItems);
    savePurchasedShoppingItemIds(nextItems.filter((item) => item.purchased).map((item) => item.id));
  }

  function clearPurchasedStatus() {
    const nextItems = shoppingItems.map((item) => ({ ...item, purchased: false }));
    setShoppingItems(nextItems);
    savePurchasedShoppingItemIds([]);
  }

  return (
    <Layout title="NutriSnap | Shopping List">
      <div className="page-shell">
        <h1 className="page-title">Shopping List</h1>
        <p className="page-lead">
          This shopping list demonstrates how AI-supported planning can reduce unnecessary purchases and
          food waste by using existing ingredients first.
        </p>

        <div className={styles.shoppingLayout}>
          <div>
            {shoppingItems.length > 0 ? (
              <div className={styles.groupGrid}>
                {groupedItems.map((group) => (
                  <ShoppingListGroup
                    category={group.category}
                    items={group.items}
                    key={group.category}
                    onTogglePurchased={togglePurchased}
                  />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                No missing ingredients detected. Add meals to the weekly menu or update pantry quantities.
              </div>
            )}
          </div>

          <div className={styles.sidePanel}>
            <Card>
              <h2 className="section-title">List summary</h2>
              <p className="muted">Selected meals: {selectedCount}</p>
              <p className="muted">Missing items: {shoppingItems.length}</p>
              <p className="muted">Marked purchased: {purchasedCount}</p>
              <div className="actions">
                <Button href="/menu" variant="secondary">
                  Back to menu
                </Button>
                <Button onClick={clearPurchasedStatus} variant="ghost">
                  Clear purchased status
                </Button>
              </div>
            </Card>
            <div style={{ marginTop: 16 }}>
              <DisclaimerBox />
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
