import Link from "next/link";
import { useRouter } from "next/router";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/profile", label: "Profile" },
  { href: "/pantry", label: "Pantry" },
  { href: "/recipes", label: "Recipes" },
  { href: "/menu", label: "Menu" },
  { href: "/shopping-list", label: "Shopping" },
  { href: "/ai-plan", label: "AI Plan" },
  { href: "/ethics", label: "Ethics" },
  { href: "/pitch", label: "Pitch" }
];

export default function Header() {
  const router = useRouter();

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link className="brand" href="/">
          <span className="brand-mark">NS</span>
          <span>NutriSnap</span>
        </Link>
        <nav className="nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <Link
              className={router.pathname === item.href ? "active" : ""}
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
