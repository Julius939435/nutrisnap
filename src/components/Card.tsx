import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  compact?: boolean;
}

export default function Card({ children, className = "", compact = false }: CardProps) {
  return <section className={`card ${compact ? "compact" : ""} ${className}`.trim()}>{children}</section>;
}
