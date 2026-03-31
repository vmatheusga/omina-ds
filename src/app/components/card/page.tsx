import { PreviewLayout, Section, PreviewBox } from "@/components/preview-layout";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function CardPage() {
  return (
    <PreviewLayout
      title="Card"
      description="Contêiner de superfície para agrupar conteúdo relacionado."
    >
      <Section title="Basic">
        <PreviewBox>
          <Card className="w-80">
            <CardHeader>
              <CardTitle>Título do Card</CardTitle>
              <CardDescription>
                Descrição breve do conteúdo do card.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Conteúdo principal do card. Pode incluir texto, imagens ou
                outros componentes.
              </p>
            </CardContent>
            <CardFooter className="flex gap-2">
              <Button variant="outline" size="sm">Cancelar</Button>
              <Button size="sm">Confirmar</Button>
            </CardFooter>
          </Card>
        </PreviewBox>
      </Section>

      <Section title="Compact">
        <PreviewBox>
          <Card className="w-72">
            <CardHeader>
              <div className="flex items-start justify-between">
                <CardTitle className="text-base">Notificação</CardTitle>
                <Badge variant="secondary">Nova</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">
                Você tem uma nova mensagem aguardando sua resposta.
              </p>
            </CardContent>
          </Card>
        </PreviewBox>
      </Section>

      <Section title="Stat cards">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {[
            { label: "Total de usuários", value: "12.400", delta: "+8%" },
            { label: "Receita mensal", value: "R$ 48.200", delta: "+12%" },
            { label: "Taxa de conversão", value: "3,2%", delta: "-0,4%" },
          ].map((stat) => (
            <Card key={stat.label}>
              <CardHeader className="pb-2">
                <CardDescription>{stat.label}</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-semibold">{stat.value}</p>
                <p
                  className={`text-xs mt-1 ${
                    stat.delta.startsWith("+")
                      ? "text-success-subtle-foreground"
                      : "text-destructive"
                  }`}
                >
                  {stat.delta} este mês
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>
    </PreviewLayout>
  );
}
