import { PreviewLayout, Section, PreviewBox } from "@/components/preview-layout";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export default function SwitchPage() {
  return (
    <PreviewLayout title="Switch" description="Controle de alternância on/off.">
      <Section title="States">
        <PreviewBox className="flex-col items-start gap-4">
          <div className="flex items-center gap-3">
            <Switch id="s1" />
            <Label htmlFor="s1">Desligado</Label>
          </div>
          <div className="flex items-center gap-3">
            <Switch id="s2" defaultChecked />
            <Label htmlFor="s2">Ligado</Label>
          </div>
          <div className="flex items-center gap-3">
            <Switch id="s3" disabled />
            <Label htmlFor="s3" className="text-muted-foreground">Desabilitado</Label>
          </div>
        </PreviewBox>
      </Section>

      <Section title="Settings list">
        <PreviewBox className="flex-col items-stretch">
          <div className="w-full max-w-sm divide-y divide-border rounded-lg border border-border">
            {[
              { label: "Modo escuro", desc: "Alterna o tema da interface", checked: false },
              { label: "Notificações", desc: "Receba alertas em tempo real", checked: true },
              { label: "2FA", desc: "Autenticação em dois fatores", checked: true },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between px-4 py-3">
                <div>
                  <p className="text-sm font-medium">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.desc}</p>
                </div>
                <Switch defaultChecked={item.checked} />
              </div>
            ))}
          </div>
        </PreviewBox>
      </Section>
    </PreviewLayout>
  );
}
