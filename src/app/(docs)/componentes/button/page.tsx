import { ComponentPage } from "@/components/docs/component-page";
import { SpecSection, SpecRow } from "@/components/docs/spec-section";
import { CodeBlock } from "@/components/docs/code-block";
import { Button } from "@/components/ui/button";
import { Loader2, Plus, Trash2 } from "lucide-react";

const specsContent = (
  <>
    <SpecSection title="Variantes">
      <SpecRow
        preview={<Button variant="default">Default</Button>}
        title="Default"
        description="Ação principal da página. Use para a ação mais importante do contexto."
      />
      <SpecRow
        preview={<Button variant="secondary">Secondary</Button>}
        title="Secondary"
        description="Ação secundária. Use junto ao Default para criar hierarquia visual."
      />
      <SpecRow
        preview={<Button variant="outline">Outline</Button>}
        title="Outline"
        description="Ação com menor peso visual. Ideal para ações terciárias ou em grupos."
      />
      <SpecRow
        preview={<Button variant="ghost">Ghost</Button>}
        title="Ghost"
        description="Sem fundo visível. Use em toolbars, sidebars e áreas densas."
      />
      <SpecRow
        preview={<Button variant="destructive">Destructive</Button>}
        title="Destructive"
        description="Ações irreversíveis como excluir ou desativar. Deve ser usada com moderação."
      />
      <SpecRow
        preview={<Button variant="link">Link</Button>}
        title="Link"
        description="Aparência de link. Use para navegação dentro de parágrafos ou textos."
      />
    </SpecSection>

    <SpecSection title="Tamanhos">
      <SpecRow
        preview={
          <div className="flex items-center gap-3">
            <Button size="sm">Small</Button>
            <Button size="default">Default</Button>
            <Button size="lg">Large</Button>
          </div>
        }
        title="Tamanhos disponíveis"
        description="sm (32px), default (36px), lg (40px). Use sm em tabelas e espaços compactos."
      />
    </SpecSection>

    <SpecSection title="Com ícone">
      <SpecRow
        preview={
          <div className="flex items-center gap-2">
            <Button><Plus className="size-4" />Adicionar</Button>
            <Button variant="destructive"><Trash2 className="size-4" />Excluir</Button>
          </div>
        }
        title="Ícone + texto"
        description="Ícones reforçam a semântica da ação. Use sempre à esquerda do texto."
      />
    </SpecSection>

    <SpecSection title="Estados">
      <SpecRow
        preview={
          <div className="flex items-center gap-2">
            <Button disabled>Disabled</Button>
            <Button disabled><Loader2 className="size-4 animate-spin" />Carregando</Button>
          </div>
        }
        title="Desabilitado / Carregando"
        description="Estado desabilitado impede interação. Use o spinner para indicar processamento."
      />
    </SpecSection>
  </>
);

const codeContent = (
  <div className="space-y-4">
    <CodeBlock
      language="tsx"
      code={`import { Button } from "@/components/ui/button"

// Variantes
<Button variant="default">Default</Button>
<Button variant="secondary">Secondary</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
<Button variant="destructive">Destructive</Button>
<Button variant="link">Link</Button>

// Tamanhos
<Button size="sm">Small</Button>
<Button size="default">Default</Button>
<Button size="lg">Large</Button>

// Com ícone
<Button>
  <Plus className="size-4" />
  Adicionar item
</Button>

// Carregando
<Button disabled>
  <Loader2 className="size-4 animate-spin" />
  Carregando...
</Button>`}
    />
  </div>
);

export default function ButtonPage() {
  return (
    <ComponentPage
      category="Inputs"
      title="Button"
      description="Componente de ação principal. Dispara eventos, submete formulários ou navega."
      specs={specsContent}
      code={codeContent}
    />
  );
}
