import { cn } from "@/lib/utils";

interface SpecRowProps {
  preview: React.ReactNode;
  title: string;
  description: string;
  className?: string;
}

export function SpecRow({ preview, title, description, className }: SpecRowProps) {
  return (
    <div className={cn("grid grid-cols-1 gap-6 border-b border-border py-8 last:border-0 md:grid-cols-2", className)}>
      <div className="flex min-h-28 items-center justify-center rounded-lg border border-border bg-card p-6">
        {preview}
      </div>
      <div className="flex flex-col justify-center gap-1.5">
        <p className="font-semibold text-foreground">{title}</p>
        <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
      </div>
    </div>
  );
}

interface SpecSectionProps {
  title: string;
  children: React.ReactNode;
}

export function SpecSection({ title, children }: SpecSectionProps) {
  return (
    <section className="mb-10">
      <h2 className="mb-2 text-xl font-semibold tracking-tight">{title}</h2>
      <div>{children}</div>
    </section>
  );
}
