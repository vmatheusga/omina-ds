import { PreviewLayout, Section, PreviewBox } from "@/components/preview-layout";
import { ButtonGroup } from "@/components/ui/button-group";
import { Button } from "@/components/ui/button";
import { AlignLeft, AlignCenter, AlignRight, Bold, Italic, Underline } from "lucide-react";

export default function ButtonGroupPage() {
  return (
    <PreviewLayout
      title="Button Group"
      description="Agrupamento de botões relacionados com bordas colapsadas."
    >
      <Section title="Default">
        <PreviewBox>
          <ButtonGroup>
            <Button variant="outline">Dia</Button>
            <Button variant="outline">Semana</Button>
            <Button variant="outline">Mês</Button>
          </ButtonGroup>
        </PreviewBox>
      </Section>

      <Section title="Text formatting">
        <PreviewBox>
          <ButtonGroup>
            <Button variant="outline" size="icon" aria-label="Negrito">
              <Bold className="size-4" />
            </Button>
            <Button variant="outline" size="icon" aria-label="Itálico">
              <Italic className="size-4" />
            </Button>
            <Button variant="outline" size="icon" aria-label="Sublinhado">
              <Underline className="size-4" />
            </Button>
          </ButtonGroup>
        </PreviewBox>
      </Section>

      <Section title="Alignment">
        <PreviewBox>
          <ButtonGroup>
            <Button variant="outline" size="icon" aria-label="Alinhar à esquerda">
              <AlignLeft className="size-4" />
            </Button>
            <Button variant="outline" size="icon" aria-label="Centralizar" className="bg-accent">
              <AlignCenter className="size-4" />
            </Button>
            <Button variant="outline" size="icon" aria-label="Alinhar à direita">
              <AlignRight className="size-4" />
            </Button>
          </ButtonGroup>
        </PreviewBox>
      </Section>
    </PreviewLayout>
  );
}
