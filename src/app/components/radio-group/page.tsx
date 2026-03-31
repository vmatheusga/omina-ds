import { PreviewLayout, Section, PreviewBox } from "@/components/preview-layout";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";

export default function RadioGroupPage() {
  return (
    <PreviewLayout
      title="Radio Group"
      description="Seleção exclusiva dentro de um grupo de opções."
    >
      <Section title="Default">
        <PreviewBox>
          <RadioGroup defaultValue="option-1" className="space-y-2">
            <div className="flex items-center gap-2">
              <RadioGroupItem value="option-1" id="r1" />
              <Label htmlFor="r1">Opção 1</Label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="option-2" id="r2" />
              <Label htmlFor="r2">Opção 2</Label>
            </div>
            <div className="flex items-center gap-2">
              <RadioGroupItem value="option-3" id="r3" />
              <Label htmlFor="r3">Opção 3</Label>
            </div>
          </RadioGroup>
        </PreviewBox>
      </Section>

      <Section title="Plan selection">
        <PreviewBox>
          <RadioGroup defaultValue="pro" className="space-y-3 w-full max-w-sm">
            {[
              { value: "free", label: "Free", desc: "Até 3 projetos" },
              { value: "pro", label: "Pro", desc: "Projetos ilimitados — R$29/mês" },
              { value: "enterprise", label: "Enterprise", desc: "Personalizado" },
            ].map((plan) => (
              <label
                key={plan.value}
                className="flex cursor-pointer items-start gap-3 rounded-lg border border-border p-3 hover:bg-accent has-[input:checked]:border-foreground"
              >
                <RadioGroupItem value={plan.value} className="mt-0.5" />
                <div>
                  <p className="text-sm font-medium">{plan.label}</p>
                  <p className="text-xs text-muted-foreground">{plan.desc}</p>
                </div>
              </label>
            ))}
          </RadioGroup>
        </PreviewBox>
      </Section>
    </PreviewLayout>
  );
}
