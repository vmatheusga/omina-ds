import { ComponentPage } from "@/components/docs/component-page";
import { CodeBlock } from "@/components/docs/code-block";

export default function Page() {
  return (
    <ComponentPage
      category="Dados"
      title="Avatar"
      description="Representação visual do usuário com suporte a imagem e fallback."
      specs={
        <div className="rounded-lg border border-dashed border-border p-12 text-center text-sm text-muted-foreground">
          Especificações em breve
        </div>
      }
      code={
        <CodeBlock
          language="tsx"
          code="// Exemplo de Avatar"
        />
      }
    />
  );
}
