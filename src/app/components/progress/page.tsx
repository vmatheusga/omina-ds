import { PreviewLayout, Section, PreviewBox } from "@/components/preview-layout";
import { Progress } from "@/components/ui/progress";

export default function ProgressPage() {
  return (
    <PreviewLayout
      title="Progress"
      description="Barra de progresso para indicar carregamento ou conclusão de tarefas."
    >
      <Section title="Values">
        <PreviewBox className="flex-col items-stretch gap-4">
          {[10, 33, 60, 80, 100].map((v) => (
            <div key={v} className="w-full max-w-sm space-y-1">
              <div className="flex justify-between">
                <span className="text-xs text-muted-foreground">Progresso</span>
                <span className="text-xs font-medium">{v}%</span>
              </div>
              <Progress value={v} />
            </div>
          ))}
        </PreviewBox>
      </Section>

      <Section title="Status colors">
        <PreviewBox className="flex-col items-stretch gap-4">
          <div className="w-full max-w-sm space-y-1">
            <span className="text-xs text-muted-foreground">Info</span>
            <Progress value={45} className="[&>div]:bg-info" />
          </div>
          <div className="w-full max-w-sm space-y-1">
            <span className="text-xs text-muted-foreground">Success</span>
            <Progress value={100} className="[&>div]:bg-success" />
          </div>
          <div className="w-full max-w-sm space-y-1">
            <span className="text-xs text-muted-foreground">Warning</span>
            <Progress value={70} className="[&>div]:bg-warning" />
          </div>
          <div className="w-full max-w-sm space-y-1">
            <span className="text-xs text-muted-foreground">Destructive</span>
            <Progress value={90} className="[&>div]:bg-destructive" />
          </div>
        </PreviewBox>
      </Section>
    </PreviewLayout>
  );
}
