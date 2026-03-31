import { PreviewLayout, Section, PreviewBox } from "@/components/preview-layout";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

export default function CheckboxPage() {
  return (
    <PreviewLayout
      title="Checkbox"
      description="Controle de seleção booleana."
    >
      <Section title="States">
        <PreviewBox className="flex-col items-start gap-4">
          <div className="flex items-center gap-2">
            <Checkbox id="c1" />
            <Label htmlFor="c1">Não selecionado</Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="c2" defaultChecked />
            <Label htmlFor="c2">Selecionado</Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="c3" disabled />
            <Label htmlFor="c3" className="text-muted-foreground">Desabilitado</Label>
          </div>
          <div className="flex items-center gap-2">
            <Checkbox id="c4" disabled defaultChecked />
            <Label htmlFor="c4" className="text-muted-foreground">Desabilitado selecionado</Label>
          </div>
        </PreviewBox>
      </Section>

      <Section title="List">
        <PreviewBox className="flex-col items-start">
          <div className="space-y-3">
            <p className="text-sm font-medium">Selecione suas preferências</p>
            {["Notificações por email", "Notificações push", "Newsletter semanal", "Atualizações do produto"].map(
              (label, i) => (
                <div key={i} className="flex items-center gap-2">
                  <Checkbox id={`pref-${i}`} defaultChecked={i < 2} />
                  <Label htmlFor={`pref-${i}`}>{label}</Label>
                </div>
              )
            )}
          </div>
        </PreviewBox>
      </Section>
    </PreviewLayout>
  );
}
