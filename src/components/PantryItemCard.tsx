import type { PantryItem } from "@/types";
import Button from "@/components/Button";
import Card from "@/components/Card";

interface PantryItemCardProps {
  item: PantryItem;
  onDelete: (id: string) => void;
  onQuantityChange: (id: string, quantity: number) => void;
}

export default function PantryItemCard({ item, onDelete, onQuantityChange }: PantryItemCardProps) {
  const statusClass =
    item.expiryStatus === "Use soon" ? "use-soon" : item.expiryStatus === "Expired" ? "expired" : "";

  return (
    <Card className={`pantry-card ${statusClass}`} compact>
      <div className="pantry-card-header">
        <div>
          <h3>{item.name}</h3>
          <p className="muted">
            {item.category} · {item.unit}
          </p>
        </div>
        <span
          className={`badge ${
            item.expiryStatus === "Use soon" ? "warning" : item.expiryStatus === "Expired" ? "danger" : ""
          }`}
        >
          {item.expiryStatus}
        </span>
      </div>
      <div className="pantry-controls">
        <div className="field">
          <label htmlFor={`quantity-${item.id}`}>Quantity</label>
          <input
            id={`quantity-${item.id}`}
            min="0"
            onChange={(event) => onQuantityChange(item.id, Number(event.target.value))}
            step="0.1"
            type="number"
            value={item.quantity}
          />
        </div>
        <Button onClick={() => onDelete(item.id)} variant="danger">
          Delete
        </Button>
      </div>
    </Card>
  );
}
