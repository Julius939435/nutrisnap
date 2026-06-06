import Button from "@/components/Button";
import Card from "@/components/Card";
import DisclaimerBox from "@/components/DisclaimerBox";
import Layout from "@/components/Layout";
import styles from "@/styles/Home.module.css";

const workflow = [
  "Set your health goal.",
  "Scan your food.",
  "Choose AI-recommended recipes.",
  "Generate a shopping list."
];

const values = [
  {
    title: "Reduces planning effort",
    text: "Moves users from pantry items to suggested meals without starting from a blank page."
  },
  {
    title: "Supports nutrition goals",
    text: "Connects health goals with simple macro estimates and meal-level nutrition information."
  },
  {
    title: "Uses existing ingredients first",
    text: "Prioritises food already at home before recommending anything new to buy."
  },
  {
    title: "Reduces food waste",
    text: "Highlights use-soon ingredients and turns missing items into a focused shopping list."
  }
];

export default function HomePage() {
  return (
    <Layout
      description="NutriSnap is an AI-powered nutrition and meal planning prototype."
      title="NutriSnap | Plan meals from what you already have"
    >
      <div className="page-shell">
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <span className={styles.eyebrow}>AI nutrition planning prototype</span>
            <h1>NutriSnap</h1>
            <p className={styles.tagline}>Plan meals from what you already have.</p>
            <p className={styles.heroText}>
              Healthy eating and food waste are hard to manage because users must plan meals, estimate
              nutrition, check ingredients, and remember what to buy. NutriSnap demonstrates how AI could
              recognise pantry foods, recommend suitable recipes, and create a shopping list that uses
              existing ingredients first.
            </p>
            <div className="actions">
              <Button href="/profile">Start Profile Setup</Button>
              <Button href="/pantry" variant="secondary">
                Scan Pantry
              </Button>
              <Button href="/ai-plan" variant="ghost">
                View AI Plan
              </Button>
            </div>
            <DisclaimerBox />
          </div>

          <div className={styles.visualPanel} aria-label="Healthy meal planning visual">
            <div className={styles.visualContent}>
              <div className={styles.miniCard}>
                <strong>Pantry detected</strong>
                <span>Chicken breast, rice, broccoli, eggs, Greek yogurt</span>
              </div>
              <div className={styles.miniCard}>
                <strong>Top recommendation</strong>
                <span>High Protein Chicken Rice Bowl · 92/100 match</span>
              </div>
              <div className={styles.miniCard}>
                <strong>Missing items</strong>
                <span>Soy sauce, lemon, oats</span>
              </div>
            </div>
          </div>
        </section>

        <section>
          <h2 className="section-title">Four-step workflow</h2>
          <div className={styles.workflow}>
            {workflow.map((step, index) => (
              <div className={styles.step} key={step}>
                <span className={styles.stepNumber}>{index + 1}</span>
                <h3>{step}</h3>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="section-title">Main value propositions</h2>
          <div className={styles.valueGrid}>
            {values.map((value) => (
              <Card className={styles.value} compact key={value.title}>
                <h3>{value.title}</h3>
                <p className="muted">{value.text}</p>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </Layout>
  );
}
