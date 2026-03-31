import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function IntroducaoPage() {
  return (
    <div className="max-w-2xl">
      <p className="mb-2 text-sm font-medium text-muted-foreground">Bem-vindo ao</p>
      <h1 className="mb-4 text-5xl font-semibold tracking-tight">Omnia Design System</h1>
      <p className="mb-8 text-lg text-muted-foreground leading-relaxed">
        Uma biblioteca de componentes React construída sobre shadcn/ui, com tokens semânticos
        extraídos diretamente do Figma. Projetada para garantir consistência entre design e código.
      </p>

      <div className="mb-12 grid gap-4 sm:grid-cols-2">
        {[
          {
            title: "Fundações",
            desc: "Cores, tipografia e tokens de design.",
            href: "/fundacoes/cores",
          },
          {
            title: "Componentes",
            desc: "Mais de 50 componentes prontos para uso.",
            href: "/componentes/button",
          },
        ].map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className="group flex flex-col justify-between rounded-lg border border-border bg-card p-5 transition-colors hover:border-foreground/20 hover:bg-accent"
          >
            <div>
              <p className="mb-1 font-semibold">{card.title}</p>
              <p className="text-sm text-muted-foreground">{card.desc}</p>
            </div>
            <ArrowRight className="mt-4 size-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
          </Link>
        ))}
      </div>

      <div className="rounded-lg border border-border bg-secondary/40 p-5">
        <p className="mb-3 text-sm font-semibold">Início rápido</p>
        <pre className="overflow-x-auto text-sm font-mono text-muted-foreground">
{`# instalar dependências
npm install

# rodar em desenvolvimento
npm run dev`}
        </pre>
      </div>
    </div>
  );
}
