import { PreviewLayout, Section, PreviewBox } from "@/components/preview-layout";
import { LinkButton } from "@/components/ui/link-button";
import { ExternalLink, ArrowRight } from "lucide-react";

export default function LinkButtonPage() {
  return (
    <PreviewLayout
      title="Link Button"
      description="Botão estilo link para navegação inline."
    >
      <Section title="Variants">
        <PreviewBox className="flex-col items-start gap-3">
          <LinkButton href="#" variant="default">Default link</LinkButton>
          <LinkButton href="#" variant="muted">Muted link</LinkButton>
          <LinkButton href="#" variant="brand">Brand link</LinkButton>
          <LinkButton href="#" variant="destructive">Destructive link</LinkButton>
        </PreviewBox>
      </Section>

      <Section title="With icon">
        <PreviewBox className="flex-col items-start gap-3">
          <LinkButton href="#">
            Saiba mais
            <ArrowRight className="size-3.5" />
          </LinkButton>
          <LinkButton href="#" target="_blank" variant="muted">
            Documentação
            <ExternalLink className="size-3.5" />
          </LinkButton>
        </PreviewBox>
      </Section>

      <Section title="Sizes">
        <PreviewBox className="flex-col items-start gap-3">
          <LinkButton href="#" size="sm">Small link</LinkButton>
          <LinkButton href="#" size="md">Medium link</LinkButton>
          <LinkButton href="#" size="lg">Large link</LinkButton>
        </PreviewBox>
      </Section>
    </PreviewLayout>
  );
}
