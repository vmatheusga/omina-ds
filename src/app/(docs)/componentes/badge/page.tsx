import { ComponentPage } from "@/components/docs/component-page";
import { SpecSection, SpecRow } from "@/components/docs/spec-section";
import { CodeBlock } from "@/components/docs/code-block";
import { Badge } from "@/components/ui/badge";

const specsContent = (
  <>
    <SpecSection title="Variantes">
      <SpecRow
        preview={<Badge variant="default">Default</Badge>}
        title="Default"
        description="Badge principal com fundo sólido. Use para categorias ou rótulos em destaque."
      />
      <SpecRow
        preview={<Badge variant="secondary">Secondary</Badge>}
        title="Secondary"
        description="Badge com menor peso visual. Ideal para tags e filtros."
      />
      <SpecRow
        preview={<Badge variant="outline">Outline</Badge>}
        title="Outline"
        description="Badge apenas com borda. Use em contextos com fundo colorido."
      />
      <SpecRow
        preview={<Badge variant="destructive">Destructive</Badge>}
        title="Destructive"
        description="Indica erros, bloqueios ou estados negativos."
      />
    </SpecSection>

    <SpecSection title="Status semântico">
      <SpecRow
        preview={
          <div className="flex flex-wrap gap-2">
            <span className="inline-flex items-center rounded-full bg-info-subtle px-2.5 py-0.5 text-xs font-medium text-info-subtle-foreground">Info</span>
            <span className="inline-flex items-center rounded-full bg-success-subtle px-2.5 py-0.5 text-xs font-medium text-success-subtle-foreground">Sucesso</span>
            <span className="inline-flex items-center rounded-full bg-warning-subtle px-2.5 py-0.5 text-xs font-medium text-warning-subtle-foreground">Aviso</span>
            <span className="inline-flex items-center rounded-full bg-destructive/10 px-2.5 py-0.5 text-xs font-medium text-destructive">Erro</span>
            <span className="inline-flex items-center rounded-full bg-brand-subtle px-2.5 py-0.5 text-xs font-medium text-brand-subtle-foreground">Brand</span>
          </div>
        }
        title="Cores de status"
        description="Use os tokens semânticos de status para comunicar o estado de itens em listas e tabelas."
      />
    </SpecSection>
  </>
);

const codeContent = (
  <CodeBlock
    language="tsx"
    code={`import { Badge } from "@/components/ui/badge"

// Variantes shadcn
<Badge variant="default">Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="outline">Outline</Badge>
<Badge variant="destructive">Destructive</Badge>

// Status semântico (com tokens Omnia)
<span className="inline-flex items-center rounded-full bg-success-subtle
  px-2.5 py-0.5 text-xs font-medium text-success-subtle-foreground">
  Ativo
</span>`}
  />
);

export default function BadgePage() {
  return (
    <ComponentPage
      category="Feedback"
      title="Badge"
      description="Indicador visual compacto para status, categorias e contagens."
      specs={specsContent}
      code={codeContent}
    />
  );
}
