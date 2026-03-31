import { PreviewLayout, Section, PreviewBox } from "@/components/preview-layout";
import { Skeleton } from "@/components/ui/skeleton";

export default function SkeletonPage() {
  return (
    <PreviewLayout
      title="Skeleton"
      description="Placeholder de carregamento para conteúdo ainda não disponível."
    >
      <Section title="Shapes">
        <PreviewBox className="flex-col items-start gap-3">
          <Skeleton className="h-4 w-64" />
          <Skeleton className="h-4 w-48" />
          <Skeleton className="h-4 w-56" />
        </PreviewBox>
      </Section>

      <Section title="Card skeleton">
        <PreviewBox>
          <div className="w-72 space-y-4 rounded-lg border border-border p-4">
            <div className="flex items-center gap-3">
              <Skeleton className="size-10 rounded-full" />
              <div className="space-y-1.5">
                <Skeleton className="h-3.5 w-28" />
                <Skeleton className="h-3 w-20" />
              </div>
            </div>
            <Skeleton className="h-3.5 w-full" />
            <Skeleton className="h-3.5 w-4/5" />
            <Skeleton className="h-3.5 w-3/5" />
            <div className="flex gap-2 pt-2">
              <Skeleton className="h-8 w-20 rounded-md" />
              <Skeleton className="h-8 w-16 rounded-md" />
            </div>
          </div>
        </PreviewBox>
      </Section>

      <Section title="Table skeleton">
        <PreviewBox>
          <div className="w-full max-w-lg space-y-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4">
                <Skeleton className="h-4 w-4 rounded-sm" />
                <Skeleton className="h-4 flex-1" />
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-6 w-16 rounded-full" />
              </div>
            ))}
          </div>
        </PreviewBox>
      </Section>
    </PreviewLayout>
  );
}
