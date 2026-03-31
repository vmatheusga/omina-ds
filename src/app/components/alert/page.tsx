import { PreviewLayout, Section } from "@/components/preview-layout";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Info, CheckCircle, AlertTriangle, XCircle } from "lucide-react";

export default function AlertPage() {
  return (
    <PreviewLayout
      title="Alert"
      description="Mensagens de feedback contextual para o usuário."
    >
      <Section title="Variants">
        <div className="space-y-3">
          <Alert>
            <Info className="size-4" />
            <AlertTitle>Default</AlertTitle>
            <AlertDescription>
              Informação geral para o usuário sem contexto específico de status.
            </AlertDescription>
          </Alert>

          <Alert className="border-info/30 bg-info-subtle text-info-subtle-foreground [&>svg]:text-info">
            <Info className="size-4" />
            <AlertTitle>Informativo</AlertTitle>
            <AlertDescription>
              Esta é uma mensagem informativa. Saiba mais sobre o que está acontecendo.
            </AlertDescription>
          </Alert>

          <Alert className="border-success/30 bg-success-subtle text-success-subtle-foreground [&>svg]:text-success">
            <CheckCircle className="size-4" />
            <AlertTitle>Sucesso</AlertTitle>
            <AlertDescription>
              A operação foi realizada com sucesso. Seus dados foram salvos.
            </AlertDescription>
          </Alert>

          <Alert className="border-warning/30 bg-warning-subtle text-warning-subtle-foreground [&>svg]:text-warning">
            <AlertTriangle className="size-4" />
            <AlertTitle>Atenção</AlertTitle>
            <AlertDescription>
              Este item está próximo do limite. Considere aumentar a capacidade.
            </AlertDescription>
          </Alert>

          <Alert variant="destructive">
            <XCircle className="size-4" />
            <AlertTitle>Erro</AlertTitle>
            <AlertDescription>
              Algo deu errado. Por favor, tente novamente ou entre em contato com o suporte.
            </AlertDescription>
          </Alert>
        </div>
      </Section>
    </PreviewLayout>
  );
}
