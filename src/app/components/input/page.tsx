import { PreviewLayout, Section, PreviewBox } from "@/components/preview-layout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Search, Mail, Eye } from "lucide-react";

export default function InputPage() {
  return (
    <PreviewLayout
      title="Input"
      description="Campo de texto para entrada de dados do usuário."
    >
      <Section title="Default">
        <PreviewBox className="flex-col items-stretch">
          <div className="w-full max-w-sm space-y-2">
            <Label htmlFor="default">Label</Label>
            <Input id="default" placeholder="Placeholder..." />
          </div>
        </PreviewBox>
      </Section>

      <Section title="States">
        <PreviewBox className="flex-col items-stretch gap-4">
          <div className="w-full max-w-sm space-y-2">
            <Label>Default</Label>
            <Input placeholder="Digite aqui..." />
          </div>
          <div className="w-full max-w-sm space-y-2">
            <Label>Disabled</Label>
            <Input disabled placeholder="Campo desabilitado" />
          </div>
          <div className="w-full max-w-sm space-y-2">
            <Label>With value</Label>
            <Input defaultValue="valor@email.com" />
          </div>
        </PreviewBox>
      </Section>

      <Section title="Types">
        <PreviewBox className="flex-col items-stretch gap-4">
          <div className="w-full max-w-sm space-y-2">
            <Label>Email</Label>
            <Input type="email" placeholder="email@exemplo.com" />
          </div>
          <div className="w-full max-w-sm space-y-2">
            <Label>Password</Label>
            <Input type="password" placeholder="••••••••" />
          </div>
          <div className="w-full max-w-sm space-y-2">
            <Label>Number</Label>
            <Input type="number" placeholder="0" />
          </div>
        </PreviewBox>
      </Section>
    </PreviewLayout>
  );
}
