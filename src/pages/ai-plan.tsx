import DisclaimerBox from "@/components/DisclaimerBox";
import InfoSection from "@/components/InfoSection";
import Layout from "@/components/Layout";
import styles from "@/styles/InfoPages.module.css";

export default function AiPlanPage() {
  return (
    <Layout title="NutriSnap | AI Development & Evaluation">
      <div className="page-shell">
        <h1 className="page-title">AI Development & Evaluation</h1>
        <p className="page-lead">
          This page explains how NutriSnap could be developed beyond the mock prototype, including required
          data, possible sources, evaluation metrics, validation, bias risks, and feasibility limits.
        </p>

        <div className={styles.sectionGrid}>
          <InfoSection title="AI Components">
            <ul>
              <li>Computer vision food recognition to identify ingredients from pantry or fridge photos.</li>
              <li>Nutrition database matching to estimate calories and macronutrients.</li>
              <li>Recipe recommendation system that matches meals to goals, pantry items, and preferences.</li>
              <li>Shopping list optimisation that reduces duplicate purchases and prioritises existing food.</li>
            </ul>
          </InfoSection>

          <InfoSection title="Data Requirements">
            <ul>
              <li>User profile data such as goal, activity level, restrictions, and preferred cooking time.</li>
              <li>Food image data with ingredient labels for model training and testing.</li>
              <li>Ingredient data including names, categories, quantities, and expiry status.</li>
              <li>Recipe data with ingredients, cooking time, difficulty, and nutrition estimates.</li>
              <li>Nutrition database values for calories, protein, carbs, and fat.</li>
              <li>User feedback data about recommendation relevance and recognition errors.</li>
            </ul>
          </InfoSection>

          <InfoSection title="Possible Data Sources">
            <ul>
              <li>Food-101 style public food image datasets for initial recognition experiments.</li>
              <li>USDA FoodData Central style public nutrition databases for nutrition values.</li>
              <li>Open recipe datasets for recipe ingredients and cooking metadata.</li>
              <li>User-submitted pantry data and user-corrected pantry records with clear consent.</li>
            </ul>
          </InfoSection>

          <InfoSection title="Data Quality, Bias, and Representativeness">
            <ul>
              <li>Food image recognition can be wrong when lighting, packaging, or mixed meals are unclear.</li>
              <li>Quantity estimation can be inaccurate without scales or user confirmation.</li>
              <li>Nutrition information may be missing, outdated, or inconsistent across databases.</li>
              <li>Western food datasets may not recognise Asian, halal, Indian vegetarian, or multicultural ingredients well.</li>
              <li>Cultural foods should be expanded through diverse datasets and correction workflows.</li>
            </ul>
          </InfoSection>

          <InfoSection title="Evaluation Metrics">
            <ul>
              <li>Ingredient recognition accuracy.</li>
              <li>False positive and false negative rates for food recognition.</li>
              <li>Ingredient quantity estimation error.</li>
              <li>Recipe recommendation relevance rating from users.</li>
              <li>Nutrition target alignment between recipes and user goals.</li>
              <li>Shopping list accuracy after comparing required ingredients with pantry items.</li>
              <li>User satisfaction score after planning and shopping workflows.</li>
            </ul>
          </InfoSection>

          <InfoSection title="Validation Strategy">
            <ul>
              <li>Test with users from different dietary and cultural backgrounds.</li>
              <li>Compare recognised ingredients with manually labelled pantry items.</li>
              <li>Check whether recommendations meet broad nutrition targets.</li>
              <li>Evaluate recommendations across vegetarian, halal, high-protein, low-carb, and budget needs.</li>
              <li>Collect user feedback, monitor errors, and refine recommendation rules.</li>
              <li>Update datasets to improve underrepresented food categories.</li>
            </ul>
          </InfoSection>
        </div>

        <div className={styles.wideSection}>
          <InfoSection title="Feasibility">
            <p className="muted">
              This prototype uses mock data so the workflow can be demonstrated without paid APIs, a backend
              database, or real model training. A real version could start with manual confirmation instead of
              fully automated decisions: the AI suggests detected foods, the user corrects mistakes, and the
              app learns which recommendations are useful. Starting with common ingredients and simple recipes
              would make the product more feasible before scaling to complex cuisines and mixed dishes.
            </p>
          </InfoSection>
        </div>

        <div className={styles.wideSection}>
          <DisclaimerBox />
        </div>
      </div>
    </Layout>
  );
}
