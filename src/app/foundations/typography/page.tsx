import { PreviewLayout, Section } from "@/components/preview-layout";

const scale = [
  { name: "text-6xl", size: "60px", weight: "Semibold", tracking: "-4%", sample: "Display 6xl" },
  { name: "text-5xl", size: "48px", weight: "Semibold", tracking: "-4%", sample: "Display 5xl" },
  { name: "text-4xl", size: "36px", weight: "Semibold", tracking: "-4%", sample: "Heading 4xl" },
  { name: "text-3xl", size: "30px", weight: "Semibold", tracking: "-4%", sample: "Heading 3xl" },
  { name: "text-2xl", size: "24px", weight: "Semibold", tracking: "-4%", sample: "Heading 2xl" },
  { name: "text-xl",  size: "20px", weight: "Semibold", tracking: "-4%", sample: "Heading xl" },
  { name: "text-lg",  size: "18px", weight: "Semibold", tracking: "-4%", sample: "Heading lg" },
  { name: "text-base",size: "16px", weight: "Regular / Medium / Semibold", tracking: "-2%", sample: "Body base" },
  { name: "text-sm",  size: "14px", weight: "Regular / Medium / Semibold", tracking: "-2%", sample: "Body sm" },
  { name: "text-xs",  size: "12px", weight: "Regular / Medium / Semibold", tracking: "0", sample: "Body xs" },
  { name: "text-2xs", size: "10px", weight: "Regular / Semibold", tracking: "0", sample: "Body 2xs" },
];

export default function TypographyPage() {
  return (
    <PreviewLayout
      title="Typography"
      description="Escala tipográfica Inter. Extraída dos text styles do Figma."
    >
      <Section title="Type Scale">
        <div className="divide-y divide-border rounded-lg border border-border overflow-hidden">
          {scale.map((item) => (
            <div
              key={item.name}
              className="flex flex-col gap-2 bg-card px-6 py-5 sm:flex-row sm:items-center sm:gap-8"
            >
              <div className="w-24 shrink-0">
                <p className="text-xs font-mono text-muted-foreground">{item.name}</p>
                <p className="text-[10px] text-muted-foreground/60">{item.size}</p>
              </div>
              <p
                className={`${item.name} font-semibold leading-tight tracking-tight flex-1 truncate`}
              >
                {item.sample}
              </p>
              <div className="shrink-0 text-right hidden sm:block">
                <p className="text-[10px] text-muted-foreground">{item.weight}</p>
                <p className="text-[10px] text-muted-foreground/60">tracking {item.tracking}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Body Variants">
        <div className="space-y-6 rounded-lg border border-border bg-card p-8">
          <div className="space-y-1">
            <p className="text-[10px] font-mono text-muted-foreground">text-base / regular</p>
            <p className="text-base">
              The quick brown fox jumps over the lazy dog. Omnia Design System.
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-mono text-muted-foreground">text-base / medium</p>
            <p className="text-base font-medium">
              The quick brown fox jumps over the lazy dog. Omnia Design System.
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-mono text-muted-foreground">text-base / semibold</p>
            <p className="text-base font-semibold">
              The quick brown fox jumps over the lazy dog. Omnia Design System.
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-mono text-muted-foreground">text-sm / regular</p>
            <p className="text-sm text-muted-foreground">
              The quick brown fox jumps over the lazy dog. Omnia Design System.
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-[10px] font-mono text-muted-foreground">text-xs / regular</p>
            <p className="text-xs text-muted-foreground">
              The quick brown fox jumps over the lazy dog. Omnia Design System.
            </p>
          </div>
        </div>
      </Section>
    </PreviewLayout>
  );
}
