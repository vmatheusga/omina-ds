import { ComponentPage } from "@/components/docs/component-page";
import { SpecSection, SpecRow } from "@/components/docs/spec-section";
import { CodeBlock } from "@/components/docs/code-block";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const specsContent = (
  <>
    <SpecSection title="Estado do campo">
      <SpecRow
        preview={
          <div className="w-full max-w-xs space-y-1.5">
            <Label>Label</Label>
            <Input placeholder="Placeholder..." />
            <p className="text-xs text-muted-foreground">Description text</p>
          </div>
        }
        title="Normal"
        description="Quando o campo ainda não foi interagido pelo usuário."
      />
      <SpecRow
        preview={
          <div className="w-full max-w-xs space-y-1.5">
            <Label className="text-muted-foreground">Label</Label>
            <Input disabled placeholder="Placeholder..." />
            <p className="text-xs text-muted-foreground">Description text</p>
          </div>
        }
        title="Disable"
        description="Quando o campo está desativado e não aceita interação do usuário."
      />
      <SpecRow
        preview={
          <div className="w-full max-w-xs space-y-1.5">
            <Label>Label</Label>
            <Input defaultValue="valor preenchido" />
            <p className="text-xs text-muted-foreground">Description text</p>
          </div>
        }
        title="Filled"
        description="Quando o campo contém um valor inserido pelo usuário."
      />
      <SpecRow
        preview={
          <div className="w-full max-w-xs space-y-1.5">
            <Label className="text-destructive">Label</Label>
            <Input className="border-destructive focus-visible:ring-destructive" placeholder="Placeholder..." />
            <p className="text-xs text-destructive">Mensagem de erro obrigatória.</p>
          </div>
        }
        title="Error"
        description="Quando há um erro de validação no campo. A mensagem deve descrever o problema."
      />
    </SpecSection>
  </>
);

const codeContent = (
  <div className="space-y-4">
    <CodeBlock
      language="tsx"
      code={`import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

// Default
<div className="space-y-1.5">
  <Label htmlFor="email">Email</Label>
  <Input id="email" type="email" placeholder="email@exemplo.com" />
</div>

// Disabled
<Input disabled placeholder="Campo desabilitado" />

// Com erro
<div className="space-y-1.5">
  <Label className="text-destructive">Email</Label>
  <Input
    className="border-destructive focus-visible:ring-destructive"
    placeholder="email@exemplo.com"
  />
  <p className="text-xs text-destructive">Email inválido.</p>
</div>`}
    />
  </div>
);

export default function InputPage() {
  return (
    <ComponentPage
      category="Inputs"
      title="Input"
      description="Campo de texto para entrada de dados do usuário. Base para todos os formulários."
      specs={specsContent}
      code={codeContent}
    />
  );
}
