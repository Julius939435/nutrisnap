import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import Button from "@/components/Button";
import Card from "@/components/Card";
import DisclaimerBox from "@/components/DisclaimerBox";
import Layout from "@/components/Layout";
import PantryItemCard from "@/components/PantryItemCard";
import { samplePantry } from "@/data/samplePantry";
import styles from "@/styles/Pantry.module.css";
import type { ExpiryStatus, IngredientCategory, PantryItem } from "@/types";
import { getPantry, savePantry } from "@/utils/storage";

const categories: IngredientCategory[] = ["Protein", "Carbs", "Vegetables", "Fruit", "Dairy", "Other"];
const expiryStatuses: ExpiryStatus[] = ["Fresh", "Use soon", "Expired"];

const emptyManualItem: Omit<PantryItem, "id"> = {
  name: "",
  quantity: 1,
  unit: "piece",
  category: "Other",
  expiryStatus: "Fresh"
};

export default function PantryPage() {
  const [pantry, setPantry] = useState<PantryItem[]>([]);
  const [manualItem, setManualItem] = useState<Omit<PantryItem, "id">>(emptyManualItem);
  const [statusMessage, setStatusMessage] = useState("");

  useEffect(() => {
    setPantry(getPantry());
  }, []);

  function simulateFoodScan() {
    setPantry(samplePantry);
    savePantry(samplePantry);
    setStatusMessage("Mock AI scan completed and saved.");
  }

  function saveCurrentPantry() {
    savePantry(pantry);
    setStatusMessage("Pantry saved to localStorage.");
  }

  function updateQuantity(id: string, quantity: number) {
    setPantry((items) => items.map((item) => (item.id === id ? { ...item, quantity } : item)));
  }

  function deleteItem(id: string) {
    setPantry((items) => items.filter((item) => item.id !== id));
  }

  function addManualItem(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!manualItem.name.trim()) {
      return;
    }

    setPantry((items) => [
      ...items,
      {
        ...manualItem,
        id: `manual-${Date.now()}`,
        name: manualItem.name.trim()
      }
    ]);
    setManualItem(emptyManualItem);
  }

  return (
    <Layout title="NutriSnap | Pantry Scan">
      <div className="page-shell">
        <div className={styles.pantryHeader}>
          <div>
            <h1 className="page-title">Pantry / Food Scan</h1>
            <p className="page-lead">
              Simulate AI food recognition, edit quantities, add missing items manually, and save the pantry
              for recipe recommendations.
            </p>
          </div>
          <div className="actions">
            <Button onClick={simulateFoodScan}>Simulate AI Food Scan</Button>
            <Button onClick={saveCurrentPantry} variant="secondary">
              Save pantry
            </Button>
          </div>
        </div>

        <div className="grid">
          <Card>
            <h2 className="section-title">Prototype explanation</h2>
            <p className="muted">
              In a real version, this step could use computer vision or deep learning image recognition to
              identify ingredients from pantry or fridge photos. This prototype uses mock data to demonstrate
              the workflow.
            </p>
            {statusMessage ? <p className="badge">{statusMessage}</p> : null}
          </Card>

          <Card>
            <h2 className="section-title">Add item manually</h2>
            <form className={styles.manualForm} onSubmit={addManualItem}>
              <div className="field">
                <label htmlFor="manual-name">Name</label>
                <input
                  id="manual-name"
                  onChange={(event) => setManualItem((item) => ({ ...item, name: event.target.value }))}
                  value={manualItem.name}
                />
              </div>
              <div className="field">
                <label htmlFor="manual-quantity">Quantity</label>
                <input
                  id="manual-quantity"
                  min="0"
                  onChange={(event) =>
                    setManualItem((item) => ({ ...item, quantity: Number(event.target.value) }))
                  }
                  step="0.1"
                  type="number"
                  value={manualItem.quantity}
                />
              </div>
              <div className="field">
                <label htmlFor="manual-unit">Unit</label>
                <input
                  id="manual-unit"
                  onChange={(event) => setManualItem((item) => ({ ...item, unit: event.target.value }))}
                  value={manualItem.unit}
                />
              </div>
              <div className="field">
                <label htmlFor="manual-category">Category</label>
                <select
                  id="manual-category"
                  onChange={(event) =>
                    setManualItem((item) => ({
                      ...item,
                      category: event.target.value as IngredientCategory
                    }))
                  }
                  value={manualItem.category}
                >
                  {categories.map((category) => (
                    <option key={category}>{category}</option>
                  ))}
                </select>
              </div>
              <div className="field">
                <label htmlFor="manual-expiry">Expiry status</label>
                <select
                  id="manual-expiry"
                  onChange={(event) =>
                    setManualItem((item) => ({
                      ...item,
                      expiryStatus: event.target.value as ExpiryStatus
                    }))
                  }
                  value={manualItem.expiryStatus}
                >
                  {expiryStatuses.map((status) => (
                    <option key={status}>{status}</option>
                  ))}
                </select>
              </div>
              <Button type="submit">Add</Button>
            </form>
          </Card>

          {pantry.length > 0 ? (
            <div className={styles.itemGrid}>
              {pantry.map((item) => (
                <PantryItemCard
                  item={item}
                  key={item.id}
                  onDelete={deleteItem}
                  onQuantityChange={updateQuantity}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              No pantry items yet. Run the mock scan or add an ingredient manually.
            </div>
          )}

          <DisclaimerBox />
        </div>
      </div>
    </Layout>
  );
}
