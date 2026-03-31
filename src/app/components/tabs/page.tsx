import { PreviewLayout, Section, PreviewBox } from "@/components/preview-layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TabsPage() {
  return (
    <PreviewLayout
      title="Tabs"
      description="Navegação por abas para organizar conteúdo em seções."
    >
      <Section title="Default">
        <PreviewBox>
          <Tabs defaultValue="overview" className="w-full max-w-lg">
            <TabsList>
              <TabsTrigger value="overview">Visão geral</TabsTrigger>
              <TabsTrigger value="analytics">Análises</TabsTrigger>
              <TabsTrigger value="settings">Configurações</TabsTrigger>
            </TabsList>
            <TabsContent value="overview">
              <Card>
                <CardHeader>
                  <CardTitle>Visão Geral</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Resumo geral das informações do painel.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="analytics">
              <Card>
                <CardHeader>
                  <CardTitle>Análises</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Métricas e estatísticas de uso.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="settings">
              <Card>
                <CardHeader>
                  <CardTitle>Configurações</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Preferências e configurações da conta.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </PreviewBox>
      </Section>

      <Section title="Disabled tab">
        <PreviewBox>
          <Tabs defaultValue="a" className="w-full max-w-sm">
            <TabsList>
              <TabsTrigger value="a">Ativo</TabsTrigger>
              <TabsTrigger value="b">Outro</TabsTrigger>
              <TabsTrigger value="c" disabled>Desabilitado</TabsTrigger>
            </TabsList>
          </Tabs>
        </PreviewBox>
      </Section>
    </PreviewLayout>
  );
}
