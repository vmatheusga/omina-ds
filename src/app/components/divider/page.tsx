import { PreviewLayout, Section, PreviewBox } from "@/components/preview-layout";
import { Divider } from "@/components/ui/divider";

export default function DividerPage() {
  return (
    <PreviewLayout
      title="Divider"
      description="Separador visual horizontal ou vertical."
    >
      <Section title="Horizontal">
        <PreviewBox className="flex-col items-stretch gap-4">
          <div className="w-full max-w-sm">
            <p className="mb-3 text-sm">Conteúdo acima</p>
            <Divider />
            <p className="mt-3 text-sm">Conteúdo abaixo</p>
          </div>
        </PreviewBox>
      </Section>

      <Section title="With label">
        <PreviewBox className="flex-col items-stretch gap-4">
          <div className="w-full max-w-sm">
            <Divider label="ou" />
          </div>
          <div className="w-full max-w-sm">
            <Divider label="Continue com" />
          </div>
        </PreviewBox>
      </Section>

      <Section title="Vertical">
        <PreviewBox>
          <div className="flex h-12 items-center gap-4">
            <span className="text-sm">Left</span>
            <Divider orientation="vertical" />
            <span className="text-sm">Right</span>
          </div>
        </PreviewBox>
      </Section>
    </PreviewLayout>
  );
}
