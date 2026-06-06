import DisclaimerBox from "@/components/DisclaimerBox";
import InfoSection from "@/components/InfoSection";
import Layout from "@/components/Layout";
import styles from "@/styles/InfoPages.module.css";

const ethicalSections = [
  {
    title: "Eating Disorder Risk",
    risk: "Over-tracking calories may harm users with disordered eating tendencies.",
    example: "A user might treat calorie targets as strict rules and become anxious about meals.",
    mitigation:
      "Use supportive language, avoid extreme calorie targets, show flexible ranges, and include help-seeking messages."
  },
  {
    title: "Medical Boundary",
    risk: "The app could be mistaken for medical or dietetic advice.",
    example: "A user with diabetes, kidney disease, pregnancy, or allergies might need professional guidance.",
    mitigation:
      "State clearly that NutriSnap provides general nutrition suggestions only and does not replace doctors or registered dietitians."
  },
  {
    title: "Privacy and Data Protection",
    risk: "Height, weight, goals, food habits, and pantry photos are sensitive personal data.",
    example: "A real product storing pantry photos and body measurements could expose personal lifestyle details.",
    mitigation:
      "Use data minimisation, clear consent, encryption in real systems, transparent retention policies, and no advertising use."
  },
  {
    title: "Bias and Cultural Food Recognition",
    risk: "Food recognition may perform worse for non-Western foods and mixed cultural meals.",
    example: "The model may recognise a sandwich but fail on Asian greens, halal dishes, or Indian vegetarian ingredients.",
    mitigation: "Train and test with diverse datasets, allow user correction, and monitor error rates by food category."
  },
  {
    title: "Inclusivity and Accessibility",
    risk: "The product could exclude users with different diets, cooking facilities, or ability needs.",
    example: "A user may need vegetarian, halal, soft-food, low-prep, or family-friendly options.",
    mitigation:
      "Support multiple dietary patterns, simple language, responsive design, and flexible recipe filters."
  },
  {
    title: "Low-Income Users and Affordability",
    risk: "Recommendations could assume expensive ingredients are affordable.",
    example: "A plan that repeatedly suggests salmon and specialty products may not suit a budget-conscious family.",
    mitigation: "Include budget-friendly recipes, pantry-first planning, seasonal ingredients, and low-cost substitutions."
  },
  {
    title: "Security Risks",
    risk: "A real platform could be targeted because it stores health-related lifestyle data.",
    example: "Unauthorised access could reveal personal goals, eating habits, and household routines.",
    mitigation:
      "Protect accounts, minimise collected data, secure photo uploads, audit access, and avoid unnecessary third-party sharing."
  },
  {
    title: "Human Oversight",
    risk: "Automated recommendations may be wrong or unsuitable.",
    example: "The system might suggest a meal containing a restricted ingredient if data is incomplete.",
    mitigation:
      "Keep users in control, show explanations, highlight missing ingredients, and make correction easy before decisions are saved."
  },
  {
    title: "Responsible Deployment Strategy",
    risk: "Launching too broadly before validation may create nutrition, privacy, or bias harms.",
    example: "A model trained on narrow data could produce confident but unreliable recommendations.",
    mitigation:
      "Begin with a limited pilot, collect feedback, validate with diverse users, review safety incidents, and update the model gradually."
  }
];

export default function EthicsPage() {
  return (
    <Layout title="NutriSnap | Ethics & Safety">
      <div className="page-shell">
        <h1 className="page-title">Ethics & Safety</h1>
        <p className="page-lead">
          Responsible AI is central to NutriSnap because food, body data, health goals, cultural identity,
          and affordability are sensitive. Each section identifies a risk, an example, and a mitigation.
        </p>

        <div className={styles.sectionGrid}>
          {ethicalSections.map((section) => (
            <InfoSection key={section.title} title={section.title}>
              <div className="risk-block">
                <p>
                  <strong>Risk:</strong> <span className="muted">{section.risk}</span>
                </p>
                <p>
                  <strong>Example:</strong> <span className="muted">{section.example}</span>
                </p>
                <p>
                  <strong>Mitigation:</strong> <span className="muted">{section.mitigation}</span>
                </p>
              </div>
            </InfoSection>
          ))}
        </div>

        <div className={styles.wideSection}>
          <DisclaimerBox />
        </div>
      </div>
    </Layout>
  );
}
