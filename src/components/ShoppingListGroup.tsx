import type { IngredientCategory, ShoppingListItem } from "@/types";
import Card from "@/components/Card";

interface ShoppingListGroupProps {
  category: IngredientCategory;
  items: ShoppingListItem[];
  onTogglePurchased: (id: string) => void;
}

export default function ShoppingListGroup({ category, items, onTogglePurchased }: ShoppingListGroupProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <Card className="shopping-group">
      <h3>{category}</h3>
      {items.map((item) => (
        <div className={`shopping-item ${item.purchased ? "purchased" : ""}`} key={item.id}>
          <label>
            <input
              checked={item.purchased}
              onChange={() => onTogglePurchased(item.id)}
              type="checkbox"
            />
            {item.name}
          </label>
          <span>
            {item.quantity} {item.unit}
          </span>
        </div>
      ))}
    </Card>
  );
}
