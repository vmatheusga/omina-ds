import { PreviewLayout, Section, PreviewBox } from "@/components/preview-layout";
import { Button } from "@/components/ui/button";
import { Loader2, Plus, Trash2 } from "lucide-react";

export default function ButtonPage() {
  return (
    <PreviewLayout
      title="Button"
      description="Componente de botão com variantes de estilo, tamanho e estado."
    >
      <Section title="Variants">
        <PreviewBox>
          <Button variant="default">Default</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button variant="link">Link</Button>
        </PreviewBox>
      </Section>

      <Section title="Sizes">
        <PreviewBox>
          <Button size="sm">Small</Button>
          <Button size="default">Default</Button>
          <Button size="lg">Large</Button>
        </PreviewBox>
      </Section>

      <Section title="With Icon">
        <PreviewBox>
          <Button>
            <Plus className="size-4" />
            Add item
          </Button>
          <Button variant="outline">
            <Plus className="size-4" />
            Add item
          </Button>
          <Button variant="destructive">
            <Trash2 className="size-4" />
            Delete
          </Button>
        </PreviewBox>
      </Section>

      <Section title="States">
        <PreviewBox>
          <Button disabled>Disabled</Button>
          <Button variant="outline" disabled>Disabled outline</Button>
          <Button disabled>
            <Loader2 className="size-4 animate-spin" />
            Loading
          </Button>
        </PreviewBox>
      </Section>
    </PreviewLayout>
  );
}
