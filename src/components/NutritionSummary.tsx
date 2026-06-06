interface NutritionSummaryProps {
  title: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  note?: string;
}

export default function NutritionSummary({
  title,
  calories,
  protein,
  carbs,
  fat,
  note
}: NutritionSummaryProps) {
  const items = [
    { label: "Calories", value: calories, unit: "kcal" },
    { label: "Protein", value: protein, unit: "g" },
    { label: "Carbs", value: carbs, unit: "g" },
    { label: "Fat", value: fat, unit: "g" }
  ];

  return (
    <div className="nutrition-summary">
      <h2 className="section-title">{title}</h2>
      <div className="nutrition-grid">
        {items.map((item) => (
          <div className="nutrition-tile" key={item.label}>
            <span>{item.label}</span>
            <strong>
              {item.value} {item.unit}
            </strong>
          </div>
        ))}
      </div>
      {note ? <p className="muted">{note}</p> : null}
    </div>
  );
}
