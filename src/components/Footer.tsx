import { DISCLAIMER } from "@/components/DisclaimerBox";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <span>NutriSnap prototype for Foundation of AI product design.</span>
        <span>{DISCLAIMER}</span>
      </div>
    </footer>
  );
}
