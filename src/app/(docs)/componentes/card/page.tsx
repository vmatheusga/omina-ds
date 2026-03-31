import { ComponentPage } from "@/components/docs/component-page";
import { SpecSection, SpecRow } from "@/components/docs/spec-section";
import { CodeBlock } from "@/components/docs/code-block";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const specsContent = (
  <>
    <SpecSection title="Anatomia">
      <SpecRow
        preview={
          <Card className="w-72">
            <CardHeader>
              <CardTitle>Título do card</CardTitle>
              <CardDescription>Descrição breve do conteúdo.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Conteúdo principal aqui.</p>
            </CardContent>
            <CardFooter className="gap-2">
              <Button variant="outline" size="sm">Cancelar</Button>
              <Button size="sm">Confirmar</Button>
            </CardFooter>
          </Card>
        }
        title="Card completo"
        description="Composto por Header (título + descrição), Content e Footer. Todos opcionais."
      />
    </SpecSection>

    <SpecSection title="Variações">
      <SpecRow
        preview={
          <Card className="w-64">
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle className="text-base">Notificação</CardTitle>
                <Badge variant="secondary" className="text-[10px]">Nova</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">Você tem uma mensagem aguardando.</p>
            </CardContent>
          </Card>
        }
        title="Sem footer"
        description="Cards informativos normalmente não precisam de ações no rodapé."
      />
      <SpecRow
        preview={
          <div className="flex gap-3">
            {[
              { label: "Usuários", value: "12.4k", delta: "+8%" },
              { label: "Receita", value: "R$48k", delta: "+12%" },
            ].map((s) => (
              <Card key={s.label} className="flex-1">
                <CardHeader className="pb-2">
                  <CardDescription>{s.label}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-xl font-semibold">{s.value}</p>
                  <p className="text-xs text-success-subtle-foreground">{s.delta}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        }
        title="Stat card"
        description="Cards de métrica. Use para dashboards com dados numéricos em destaque."
      />
    </SpecSection>
  </>
);

const codeContent = (
  <CodeBlock
    language="tsx"
    code={`import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

<Card>
  <CardHeader>
    <CardTitle>Título</CardTitle>
    <CardDescription>Descrição do card.</CardDescription>
  </CardHeader>
  <CardContent>
    <p>Conteúdo aqui.</p>
  </CardContent>
  <CardFooter>
    <Button>Ação</Button>
  </CardFooter>
</Card>`}
  />
);

export default function CardPage() {
  return (
    <ComponentPage
      category="Layout"
      title="Card"
      description="Contêiner de superfície para agrupar conteúdo relacionado visualmente."
      specs={specsContent}
      code={codeContent}
    />
  );
}
