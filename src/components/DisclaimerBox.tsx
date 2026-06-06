export const DISCLAIMER =
  "NutriSnap provides general nutrition suggestions only and does not replace medical advice from doctors or registered dietitians.";

export default function DisclaimerBox() {
  return (
    <div className="disclaimer">
      <strong>Important disclaimer</strong>
      {DISCLAIMER}
    </div>
  );
}
