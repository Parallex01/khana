import type { ReactNode } from "react";

interface PageShellProps {
  eyebrow: string;
  title: string;
  intro: string;
  children: ReactNode;
}

export default function PageShell({ eyebrow, title, intro, children }: PageShellProps) {
  return (
    <main className="khana-page">
      <header className="khana-page-hero khana-container">
        <p className="khana-page-eyebrow">{eyebrow}</p>
        <h1 className="display-heading">{title}</h1>
        <p className="khana-page-intro">{intro}</p>
      </header>
      <div className="khana-container khana-page-content">{children}</div>
    </main>
  );
}

