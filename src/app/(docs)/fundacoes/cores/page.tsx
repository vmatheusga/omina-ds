interface SwatchProps {
  name: string;
  variable: string;
}

function Swatch({ name, variable }: SwatchProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <div
        className="h-12 w-full rounded-md border border-black/5 dark:border-white/5"
        style={{ backgroundColor: `var(${variable})` }}
      />
      <div>
        <p className="text-xs font-medium">{name}</p>
        <p className="font-mono text-[10px] text-muted-foreground">{variable}</p>
      </div>
    </div>
  );
}

const groups = [
  { title: "Geral", swatches: [
    { name: "Background", variable: "--background" },
    { name: "Foreground", variable: "--foreground" },
    { name: "Primary", variable: "--primary" },
    { name: "Primary FG", variable: "--primary-foreground" },
    { name: "Secondary", variable: "--secondary" },
    { name: "Secondary FG", variable: "--secondary-foreground" },
    { name: "Muted", variable: "--muted" },
    { name: "Muted FG", variable: "--muted-foreground" },
    { name: "Accent", variable: "--accent" },
    { name: "Accent FG", variable: "--accent-foreground" },
  ]},
  { title: "Bordas", swatches: [
    { name: "Border", variable: "--border" },
    { name: "Input", variable: "--input" },
    { name: "Ring", variable: "--ring" },
  ]},
  { title: "Superfícies", swatches: [
    { name: "Card", variable: "--card" },
    { name: "Card FG", variable: "--card-foreground" },
    { name: "Popover", variable: "--popover" },
    { name: "Popover FG", variable: "--popover-foreground" },
  ]},
  { title: "Destrutivo", swatches: [
    { name: "Destructive", variable: "--destructive" },
    { name: "Destructive FG", variable: "--destructive-foreground" },
  ]},
  { title: "Brand", swatches: [
    { name: "Brand", variable: "--brand" },
    { name: "Brand FG", variable: "--brand-foreground" },
    { name: "Brand Subtle", variable: "--brand-subtle" },
    { name: "Brand Subtle FG", variable: "--brand-subtle-foreground" },
  ]},
  { title: "Info", swatches: [
    { name: "Info", variable: "--info" },
    { name: "Info FG", variable: "--info-foreground" },
    { name: "Info Subtle", variable: "--info-subtle" },
    { name: "Info Subtle FG", variable: "--info-subtle-foreground" },
  ]},
  { title: "Sucesso", swatches: [
    { name: "Success", variable: "--success" },
    { name: "Success FG", variable: "--success-foreground" },
    { name: "Success Subtle", variable: "--success-subtle" },
    { name: "Success Subtle FG", variable: "--success-subtle-foreground" },
  ]},
  { title: "Aviso", swatches: [
    { name: "Warning", variable: "--warning" },
    { name: "Warning FG", variable: "--warning-foreground" },
    { name: "Warning Subtle", variable: "--warning-subtle" },
    { name: "Warning Subtle FG", variable: "--warning-subtle-foreground" },
  ]},
];

export default function CoresPage() {
  return (
    <div className="max-w-3xl">
      <p className="mb-2 text-sm text-muted-foreground">Fundações</p>
      <h1 className="mb-2 text-4xl font-semibold tracking-tight">Cores</h1>
      <p className="mb-10 text-lg text-muted-foreground">
        Tokens semânticos extraídos do Figma. Todos suportam light e dark mode.
      </p>
      <div className="space-y-10">
        {groups.map((group) => (
          <section key={group.title}>
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              {group.title}
            </h2>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 md:grid-cols-5">
              {group.swatches.map((s) => (
                <Swatch key={s.variable} {...s} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
