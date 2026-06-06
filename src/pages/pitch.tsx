import Button from "@/components/Button";
import Card from "@/components/Card";
import DisclaimerBox from "@/components/DisclaimerBox";
import InfoSection from "@/components/InfoSection";
import Layout from "@/components/Layout";
import styles from "@/styles/InfoPages.module.css";

export default function PitchPage() {
  return (
    <Layout title="NutriSnap | Pitch">
      <div className="page-shell">
        <h1 className="page-title">NutriSnap Pitch</h1>
        <p className="page-lead">
          A concise summary for a three-minute Foundation of AI presentation: problem, solution, users,
          workflow, AI relevance, value, responsible design, and future development.
        </p>

        <div className={styles.pitchGrid}>
          <div className="grid">
            <div className={styles.callout}>
              <h2>One-sentence pitch</h2>
              <p>
                NutriSnap helps people plan healthier meals from food they already have by combining pantry
                recognition, recipe recommendations, nutrition estimates, and shopping-list generation.
              </p>
            </div>
            <Card>
              <h2 className="section-title">Product workflow</h2>
              <ol className="ingredient-list">
                <li>Create a personal health profile.</li>
                <li>Scan or enter existing food at home.</li>
                <li>Review AI-style recipe recommendations.</li>
                <li>Select meals for the weekly menu.</li>
                <li>Generate a shopping list from missing ingredients.</li>
                <li>Review ethics, privacy, and evaluation considerations.</li>
              </ol>
              <div className="actions" style={{ marginTop: 16 }}>
                <Button href="/profile">Try the workflow</Button>
                <Button href="/ai-plan" variant="secondary">
                  View AI plan
                </Button>
              </div>
            </Card>
            <DisclaimerBox />
          </div>

          <div className={styles.sectionGrid}>
            <InfoSection title="Problem">
              <p className="muted">
                Many people want to eat healthier, lose fat, gain muscle, feed a family, or reduce waste,
                but meal planning takes time and often ignores food already at home.
              </p>
            </InfoSection>
            <InfoSection title="Solution">
              <p className="muted">
                NutriSnap starts with the pantry, estimates broad nutrition needs, recommends recipes, and
                turns missing ingredients into a focused shopping list.
              </p>
            </InfoSection>
            <InfoSection title="Target Users">
              <ul>
                <li>Fitness users focused on fat loss or muscle gain.</li>
                <li>Families wanting healthier meals with less waste.</li>
                <li>Users with vegetarian, high-protein, low-carb, budget, or restricted food needs.</li>
              </ul>
            </InfoSection>
            <InfoSection title="Why AI Is Suitable">
              <ul>
                <li>Food recognition can identify available ingredients from photos.</li>
                <li>Recommendation logic can match recipes to user goals and preferences.</li>
                <li>Nutrition estimation can support healthier decisions.</li>
                <li>Shopping list generation can reduce unnecessary purchases.</li>
              </ul>
            </InfoSection>
            <InfoSection title="Value Proposition">
              <ul>
                <li>Less planning effort.</li>
                <li>Clearer connection between meals and goals.</li>
                <li>More use of existing ingredients.</li>
                <li>Reduced food waste and duplicated shopping.</li>
              </ul>
            </InfoSection>
            <InfoSection title="Responsible AI Focus">
              <p className="muted">
                NutriSnap shows recommendation reasons, keeps users in control, warns that estimates are not
                medical advice, and identifies bias, privacy, cultural inclusion, affordability, and eating
                disorder risks.
              </p>
            </InfoSection>
            <InfoSection title="Future Development Plan">
              <ul>
                <li>Add real image recognition with user confirmation.</li>
                <li>Expand culturally diverse ingredient and recipe coverage.</li>
                <li>Validate nutrition estimates with reliable public databases.</li>
                <li>Collect feedback on recommendation quality and shopping list accuracy.</li>
              </ul>
            </InfoSection>
          </div>
        </div>
      </div>
    </Layout>
  );
}
