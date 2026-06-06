import type { ReactNode } from "react";
import Card from "@/components/Card";

interface InfoSectionProps {
  children: ReactNode;
  title: string;
}

export default function InfoSection({ children, title }: InfoSectionProps) {
  return (
    <Card className="info-section">
      <h2>{title}</h2>
      {children}
    </Card>
  );
}
