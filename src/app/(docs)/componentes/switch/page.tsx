import { ComponentPage } from "@/components/docs/component-page";
import { SpecSection, SpecRow } from "@/components/docs/spec-section";
import { CodeBlock } from "@/components/docs/code-block";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

const specsContent = (
  <SpecSection title="Estados">
    <SpecRow
      preview={
        <div className="flex items-center gap-3">
          <Switch id="s-off" />
          <Label htmlFor="s-off">Desligado</Label>
        </div>
      }
      title="Off"
      description="Funcionalidade desativada. Estado padrão para configurações opcionais."
    />
    <SpecRow
      preview={
        <div className="flex items-center gap-3">
          <Switch id="s-on" defaultChecked />
          <Label htmlFor="s-on">Ligado</Label>
        </div>
      }
      title="On"
      description="Funcionalidade ativada pelo usuário."
    />
    <SpecRow
      preview={
        <div className="flex items-center gap-3">
          <Switch id="s-dis" disabled />
          <Label htmlFor="s-dis" className="text-muted-foreground">Desabilitado</Label>
        </div>
      }
      title="Disabled"
      description="Estado não interativo. Use quando a configuração não está disponível."
    />
  </SpecSection>
);

const codeContent = (
  <CodeBlock
    language="tsx"
    code={`import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

<div className="flex items-center gap-3">
  <Switch id="notifications" defaultChecked />
  <Label htmlFor="notifications">Notificações</Label>
</div>

// Controlled
const [enabled, setEnabled] = useState(false)

<Switch
  checked={enabled}
  onCheckedChange={setEnabled}
/>`}
  />
);

export default function SwitchPage() {
  return (
    <ComponentPage
      category="Inputs"
      title="Switch"
      description="Controle de alternância on/off. Use para ativar ou desativar configurações."
      specs={specsContent}
      code={codeContent}
    />
  );
}
