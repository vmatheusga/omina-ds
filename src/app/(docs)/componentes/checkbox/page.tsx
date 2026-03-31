import { ComponentPage } from "@/components/docs/component-page";
import { SpecSection, SpecRow } from "@/components/docs/spec-section";
import { CodeBlock } from "@/components/docs/code-block";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";

const specsContent = (
  <SpecSection title="Estados">
    <SpecRow
      preview={
        <div className="flex items-center gap-2">
          <Checkbox id="c-default" />
          <Label htmlFor="c-default">Não selecionado</Label>
        </div>
      }
      title="Default"
      description="Estado inicial, sem nenhuma seleção."
    />
    <SpecRow
      preview={
        <div className="flex items-center gap-2">
          <Checkbox id="c-checked" defaultChecked />
          <Label htmlFor="c-checked">Selecionado</Label>
        </div>
      }
      title="Checked"
      description="Item selecionado pelo usuário."
    />
    <SpecRow
      preview={
        <div className="flex items-center gap-2">
          <Checkbox id="c-disabled" disabled />
          <Label htmlFor="c-disabled" className="text-muted-foreground">Desabilitado</Label>
        </div>
      }
      title="Disabled"
      description="Seleção não disponível. Use quando a opção não é aplicável no contexto atual."
    />
    <SpecRow
      preview={
        <div className="flex items-center gap-2">
          <Checkbox id="c-disabled-checked" disabled defaultChecked />
          <Label htmlFor="c-disabled-checked" className="text-muted-foreground">Desabilitado e selecionado</Label>
        </div>
      }
      title="Disabled checked"
      description="Valor fixado que não pode ser alterado pelo usuário."
    />
  </SpecSection>
);

const codeContent = (
  <CodeBlock
    language="tsx"
    code={`import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

<div className="flex items-center gap-2">
  <Checkbox id="terms" />
  <Label htmlFor="terms">
    Aceito os termos de uso
  </Label>
</div>

// Controlled
const [checked, setChecked] = useState(false)

<Checkbox
  checked={checked}
  onCheckedChange={setChecked}
/>`}
  />
);

export default function CheckboxPage() {
  return (
    <ComponentPage
      category="Inputs"
      title="Checkbox"
      description="Controle de seleção booleana. Permite marcar ou desmarcar uma opção."
      specs={specsContent}
      code={codeContent}
    />
  );
}
