import { PreviewLayout, Section, PreviewBox } from "@/components/preview-layout";
import { Spinner } from "@/components/ui/spinner";
import { Button } from "@/components/ui/button";

export default function SpinnerPage() {
  return (
    <PreviewLayout
      title="Spinner"
      description="Indicador de carregamento em progresso."
    >
      <Section title="Sizes">
        <PreviewBox>
          <Spinner className="size-4" />
          <Spinner className="size-5" />
          <Spinner className="size-6" />
          <Spinner className="size-8" />
          <Spinner className="size-10" />
        </PreviewBox>
      </Section>

      <Section title="Colors">
        <PreviewBox>
          <Spinner className="size-6 text-foreground" />
          <Spinner className="size-6 text-muted-foreground" />
          <Spinner className="size-6 text-brand" />
          <Spinner className="size-6 text-info" />
          <Spinner className="size-6 text-success" />
          <Spinner className="size-6 text-destructive" />
        </PreviewBox>
      </Section>

      <Section title="In button">
        <PreviewBox>
          <Button disabled>
            <Spinner className="size-4" />
            Salvando...
          </Button>
          <Button variant="outline" disabled>
            <Spinner className="size-4" />
            Carregando
          </Button>
        </PreviewBox>
      </Section>
    </PreviewLayout>
  );
}
