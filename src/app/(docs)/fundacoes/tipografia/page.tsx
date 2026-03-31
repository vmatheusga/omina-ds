const scale = [
  { name: "text-6xl", size: "60px", sample: "Display 6xl" },
  { name: "text-5xl", size: "48px", sample: "Display 5xl" },
  { name: "text-4xl", size: "36px", sample: "Heading 4xl" },
  { name: "text-3xl", size: "30px", sample: "Heading 3xl" },
  { name: "text-2xl", size: "24px", sample: "Heading 2xl" },
  { name: "text-xl",  size: "20px", sample: "Heading xl" },
  { name: "text-lg",  size: "18px", sample: "Heading lg" },
  { name: "text-base",size: "16px", sample: "Body base" },
  { name: "text-sm",  size: "14px", sample: "Body sm" },
  { name: "text-xs",  size: "12px", sample: "Body xs" },
  { name: "text-2xs", size: "10px", sample: "Body 2xs" },
];

export default function TipografiaPage() {
  return (
    <div className="max-w-3xl">
      <p className="mb-2 text-sm text-muted-foreground">Fundações</p>
      <h1 className="mb-2 text-4xl font-semibold tracking-tight">Tipografia</h1>
      <p className="mb-10 text-lg text-muted-foreground">
        Escala Inter. Extraída dos text styles do Figma.
      </p>

      <div className="divide-y divide-border overflow-hidden rounded-lg border border-border">
        {scale.map((item) => (
          <div key={item.name} className="flex items-center gap-6 bg-card px-6 py-4">
            <div className="w-20 shrink-0">
              <p className="font-mono text-xs text-muted-foreground">{item.name}</p>
              <p className="text-[10px] text-muted-foreground/60">{item.size}</p>
            </div>
            <p className={`${item.name} font-semibold tracking-tight flex-1 truncate`}>
              {item.sample}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
