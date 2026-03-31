import { PreviewLayout, Section } from "@/components/preview-layout";

interface SwatchProps {
  name: string;
  variable: string;
  textClass?: string;
}

function Swatch({ name, variable, textClass = "text-foreground" }: SwatchProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <div
        className="h-12 w-full rounded-md border border-black/5"
        style={{ backgroundColor: `var(${variable})` }}
      />
      <div>
        <p className="text-xs font-medium">{name}</p>
        <p className="text-[10px] text-muted-foreground font-mono">{variable}</p>
      </div>
    </div>
  );
}

const groups = [
  {
    title: "General",
    swatches: [
      { name: "Background",   variable: "--background" },
      { name: "Foreground",   variable: "--foreground" },
      { name: "Primary",      variable: "--primary" },
      { name: "Primary FG",   variable: "--primary-foreground" },
      { name: "Secondary",    variable: "--secondary" },
      { name: "Secondary FG", variable: "--secondary-foreground" },
      { name: "Muted",        variable: "--muted" },
      { name: "Muted FG",     variable: "--muted-foreground" },
      { name: "Accent",       variable: "--accent" },
      { name: "Accent FG",    variable: "--accent-foreground" },
    ],
  },
  {
    title: "Borders & Controls",
    swatches: [
      { name: "Border",       variable: "--border" },
      { name: "Input",        variable: "--input" },
      { name: "Ring",         variable: "--ring" },
    ],
  },
  {
    title: "Surfaces",
    swatches: [
      { name: "Card",          variable: "--card" },
      { name: "Card FG",       variable: "--card-foreground" },
      { name: "Popover",       variable: "--popover" },
      { name: "Popover FG",    variable: "--popover-foreground" },
    ],
  },
  {
    title: "Destructive",
    swatches: [
      { name: "Destructive",    variable: "--destructive" },
      { name: "Destructive FG", variable: "--destructive-foreground" },
    ],
  },
  {
    title: "Brand",
    swatches: [
      { name: "Brand",                 variable: "--brand" },
      { name: "Brand FG",              variable: "--brand-foreground" },
      { name: "Brand Subtle",          variable: "--brand-subtle" },
      { name: "Brand Subtle FG",       variable: "--brand-subtle-foreground" },
    ],
  },
  {
    title: "Info",
    swatches: [
      { name: "Info",             variable: "--info" },
      { name: "Info FG",          variable: "--info-foreground" },
      { name: "Info Subtle",      variable: "--info-subtle" },
      { name: "Info Subtle FG",   variable: "--info-subtle-foreground" },
    ],
  },
  {
    title: "Success",
    swatches: [
      { name: "Success",               variable: "--success" },
      { name: "Success FG",            variable: "--success-foreground" },
      { name: "Success Subtle",        variable: "--success-subtle" },
      { name: "Success Subtle FG",     variable: "--success-subtle-foreground" },
    ],
  },
  {
    title: "Warning",
    swatches: [
      { name: "Warning",               variable: "--warning" },
      { name: "Warning FG",            variable: "--warning-foreground" },
      { name: "Warning Subtle",        variable: "--warning-subtle" },
      { name: "Warning Subtle FG",     variable: "--warning-subtle-foreground" },
    ],
  },
  {
    title: "Sidebar",
    swatches: [
      { name: "Sidebar",               variable: "--sidebar" },
      { name: "Sidebar FG",            variable: "--sidebar-foreground" },
      { name: "Sidebar Primary",       variable: "--sidebar-primary" },
      { name: "Sidebar Primary FG",    variable: "--sidebar-primary-foreground" },
      { name: "Sidebar Accent",        variable: "--sidebar-accent" },
      { name: "Sidebar Accent FG",     variable: "--sidebar-accent-foreground" },
      { name: "Sidebar Border",        variable: "--sidebar-border" },
    ],
  },
];

export default function ColorsPage() {
  return (
    <PreviewLayout
      title="Colors"
      description="Tokens semânticos de cor extraídos do Figma. Suporta modo claro e escuro."
    >
      {groups.map((group) => (
        <Section key={group.title} title={group.title}>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 md:grid-cols-5">
            {group.swatches.map((s) => (
              <Swatch key={s.variable} {...s} />
            ))}
          </div>
        </Section>
      ))}
    </PreviewLayout>
  );
}
