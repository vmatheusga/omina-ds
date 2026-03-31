import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";

const sections = [
  {
    title: "Foundations",
    items: [
      { label: "Colors", href: "/foundations/colors" },
      { label: "Typography", href: "/foundations/typography" },
    ],
  },
  {
    title: "Buttons",
    items: [
      { label: "Button", href: "/components/button" },
      { label: "Icon Button", href: "/components/icon-button" },
      { label: "Button Group", href: "/components/button-group" },
      { label: "Link Button", href: "/components/link-button" },
    ],
  },
  {
    title: "Feedback",
    items: [
      { label: "Alert", href: "/components/alert" },
      { label: "Alert Dialog", href: "/components/alert-dialog" },
      { label: "Badge", href: "/components/badge" },
      { label: "Dialog", href: "/components/dialog" },
      { label: "Empty", href: "/components/empty" },
      { label: "Progress", href: "/components/progress" },
      { label: "Skeleton", href: "/components/skeleton" },
      { label: "Sonner", href: "/components/sonner" },
      { label: "Spinner", href: "/components/spinner" },
      { label: "Tooltip", href: "/components/tooltip" },
    ],
  },
  {
    title: "Forms",
    items: [
      { label: "Checkbox", href: "/components/checkbox" },
      { label: "Combobox", href: "/components/combobox" },
      { label: "Date Picker", href: "/components/date-picker" },
      { label: "Dropdown Menu", href: "/components/dropdown-menu" },
      { label: "Field", href: "/components/field" },
      { label: "Input", href: "/components/input" },
      { label: "Input Group", href: "/components/input-group" },
      { label: "Kbd", href: "/components/kbd" },
      { label: "Label", href: "/components/label" },
      { label: "Radio Group", href: "/components/radio-group" },
      { label: "Select", href: "/components/select" },
      { label: "Slider", href: "/components/slider" },
      { label: "Switch", href: "/components/switch" },
      { label: "Textarea", href: "/components/textarea" },
      { label: "Toggle", href: "/components/toggle" },
    ],
  },
  {
    title: "Layout",
    items: [
      { label: "Accordion", href: "/components/accordion" },
      { label: "Card", href: "/components/card" },
      { label: "Divider", href: "/components/divider" },
      { label: "Resizable", href: "/components/resizable" },
      { label: "Scroll Area", href: "/components/scroll-area" },
      { label: "Sheet", href: "/components/sheet" },
      { label: "Table", href: "/components/table" },
      { label: "Tabs", href: "/components/tabs" },
    ],
  },
  {
    title: "Navigation",
    items: [
      { label: "Breadcrumb", href: "/components/breadcrumb" },
      { label: "Command", href: "/components/command" },
      { label: "Navigation Menu", href: "/components/navigation-menu" },
      { label: "Pagination", href: "/components/pagination" },
      { label: "Popover", href: "/components/popover" },
      { label: "Sidebar", href: "/components/sidebar" },
    ],
  },
  {
    title: "Data Display",
    items: [
      { label: "Avatar", href: "/components/avatar" },
      { label: "Carousel", href: "/components/carousel" },
      { label: "Item", href: "/components/item" },
    ],
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
          <div className="flex items-center gap-3">
            <div className="size-7 rounded-md bg-brand" />
            <span className="text-sm font-semibold tracking-tight">
              Omnia Design System
            </span>
          </div>
          <ThemeToggle />
        </div>
      </header>

      {/* Hero */}
      <section className="border-b border-border bg-secondary/40 py-16">
        <div className="mx-auto max-w-6xl px-6">
          <p className="mb-2 text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Design System
          </p>
          <h1 className="mb-4 text-5xl font-semibold tracking-tight">
            Omnia
          </h1>
          <p className="max-w-lg text-base text-muted-foreground">
            Sistema de design baseado em React e shadcn/ui. Tokens semânticos
            extraídos diretamente do Figma — cores, tipografia e componentes
            prontos para uso.
          </p>
        </div>
      </section>

      {/* Component index */}
      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="grid gap-10">
          {sections.map((section) => (
            <div key={section.title}>
              <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                {section.title}
              </h2>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {section.items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="group flex h-20 flex-col justify-between rounded-lg border border-border bg-card px-4 py-3 transition-colors hover:border-foreground/20 hover:bg-accent"
                  >
                    <div className="size-2 rounded-full bg-border transition-colors group-hover:bg-foreground/40" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </main>

      <footer className="border-t border-border py-8">
        <div className="mx-auto max-w-6xl px-6">
          <p className="text-xs text-muted-foreground">
            Omnia Design System — React + shadcn/ui
          </p>
        </div>
      </footer>
    </div>
  );
}
