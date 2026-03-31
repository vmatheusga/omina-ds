import { PreviewLayout, Section, PreviewBox } from "@/components/preview-layout";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const items = [
  {
    value: "item-1",
    trigger: "O que é o Omnia Design System?",
    content:
      "O Omnia é um sistema de design construído com React e shadcn/ui, com tokens semânticos extraídos diretamente do Figma, garantindo consistência entre design e código.",
  },
  {
    value: "item-2",
    trigger: "Como instalar os componentes?",
    content:
      "Os componentes são instalados via npx shadcn@latest add [componente]. Todos os tokens de cor e tipografia já estão configurados no globals.css.",
  },
  {
    value: "item-3",
    trigger: "Suporte a dark mode?",
    content:
      "Sim. Todos os tokens semânticos possuem valores para light e dark mode. O tema é controlado via next-themes com a classe .dark no elemento html.",
  },
];

export default function AccordionPage() {
  return (
    <PreviewLayout
      title="Accordion"
      description="Seções expansíveis para organizar conteúdo com hierarquia."
    >
      <Section title="Default (single)">
        <PreviewBox className="items-start">
          <Accordion defaultValue={["item-1"]} className="w-full max-w-lg">
            {items.map((item) => (
              <AccordionItem key={item.value} value={item.value}>
                <AccordionTrigger>{item.trigger}</AccordionTrigger>
                <AccordionContent>{item.content}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </PreviewBox>
      </Section>

      <Section title="Multiple open">
        <PreviewBox className="items-start">
          <Accordion defaultValue={["item-1", "item-2"]} className="w-full max-w-lg">
            {items.map((item) => (
              <AccordionItem key={item.value} value={item.value}>
                <AccordionTrigger>{item.trigger}</AccordionTrigger>
                <AccordionContent>{item.content}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </PreviewBox>
      </Section>
    </PreviewLayout>
  );
}
