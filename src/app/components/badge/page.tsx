import { PreviewLayout, Section, PreviewBox } from "@/components/preview-layout";
import { Badge } from "@/components/ui/badge";

export default function BadgePage() {
  return (
    <PreviewLayout
      title="Badge"
      description="Indicador visual para status, categorias e contagens."
    >
      <Section title="Variants">
        <PreviewBox>
          <Badge variant="default">Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="destructive">Destructive</Badge>
        </PreviewBox>
      </Section>

      <Section title="Status (custom)">
        <PreviewBox>
          <span className="inline-flex items-center rounded-full bg-info-subtle px-2.5 py-0.5 text-xs font-medium text-info-subtle-foreground">
            Info
          </span>
          <span className="inline-flex items-center rounded-full bg-success-subtle px-2.5 py-0.5 text-xs font-medium text-success-subtle-foreground">
            Success
          </span>
          <span className="inline-flex items-center rounded-full bg-warning-subtle px-2.5 py-0.5 text-xs font-medium text-warning-subtle-foreground">
            Warning
          </span>
          <span className="inline-flex items-center rounded-full bg-destructive/10 px-2.5 py-0.5 text-xs font-medium text-destructive">
            Error
          </span>
          <span className="inline-flex items-center rounded-full bg-brand-subtle px-2.5 py-0.5 text-xs font-medium text-brand-subtle-foreground">
            Brand
          </span>
        </PreviewBox>
      </Section>
    </PreviewLayout>
  );
}
