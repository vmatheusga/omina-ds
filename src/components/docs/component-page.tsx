import { cn } from "@/lib/utils";

interface ComponentPageProps {
  title: string;
  description: string;
  category?: string;
  badge?: string;
  specs: React.ReactNode;
  code: React.ReactNode;
}

export function ComponentPage({
  title,
  description,
  category,
  badge,
  specs,
  code,
}: ComponentPageProps) {
  return (
    <div className="min-w-0">
      {/* Header */}
      <div className="mb-8 border-b border-border pb-8">
        {category && (
          <p className="mb-2 text-sm text-muted-foreground">{category}</p>
        )}
        <div className="flex items-center gap-3">
          <h1 className="text-4xl font-semibold tracking-tight">{title}</h1>
          {badge && (
            <span className="inline-flex items-center rounded border border-border px-2 py-0.5 text-xs font-medium text-muted-foreground">
              {badge}
            </span>
          )}
        </div>
        <p className="mt-2 text-lg text-muted-foreground">{description}</p>
      </div>

      {/* Tabs */}
      <ComponentTabs specs={specs} code={code} />
    </div>
  );
}

// Client-side tabs
import { ComponentTabs } from "./component-tabs";
