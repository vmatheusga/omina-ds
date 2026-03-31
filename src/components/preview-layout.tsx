import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";

interface PreviewLayoutProps {
  title: string;
  description?: string;
  children: React.ReactNode;
}

export function PreviewLayout({ title, description, children }: PreviewLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-4xl items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft className="size-4" />
              Omnia
            </Link>
            <span className="text-muted-foreground/40">/</span>
            <span className="text-sm font-medium">{title}</span>
          </div>
          <ThemeToggle />
        </div>
      </header>

      <main className="mx-auto max-w-4xl px-6 py-12">
        <div className="mb-10">
          <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
          {description && (
            <p className="mt-2 text-base text-muted-foreground">{description}</p>
          )}
        </div>
        {children}
      </main>
    </div>
  );
}

interface SectionProps {
  title: string;
  children: React.ReactNode;
}

export function Section({ title, children }: SectionProps) {
  return (
    <section className="mb-12">
      <h2 className="mb-6 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        {title}
      </h2>
      {children}
    </section>
  );
}

interface PreviewBoxProps {
  children: React.ReactNode;
  className?: string;
}

export function PreviewBox({ children, className }: PreviewBoxProps) {
  return (
    <div
      className={`flex min-h-32 flex-wrap items-center justify-center gap-4 rounded-lg border border-border bg-card p-8 ${className ?? ""}`}
    >
      {children}
    </div>
  );
}
