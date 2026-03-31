import { PreviewLayout, Section, PreviewBox } from "@/components/preview-layout";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

export default function SelectPage() {
  return (
    <PreviewLayout
      title="Select"
      description="Campo de seleção de opção única com dropdown."
    >
      <Section title="Default">
        <PreviewBox>
          <div className="w-56 space-y-2">
            <Label>Selecione um país</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="País..." />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="br">Brasil</SelectItem>
                <SelectItem value="pt">Portugal</SelectItem>
                <SelectItem value="us">Estados Unidos</SelectItem>
                <SelectItem value="gb">Reino Unido</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </PreviewBox>
      </Section>

      <Section title="With groups">
        <PreviewBox>
          <div className="w-64 space-y-2">
            <Label>Tipo de conta</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Selecione..." />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectLabel>Pessoal</SelectLabel>
                  <SelectItem value="free">Free</SelectItem>
                  <SelectItem value="pro">Pro</SelectItem>
                </SelectGroup>
                <SelectGroup>
                  <SelectLabel>Empresa</SelectLabel>
                  <SelectItem value="team">Team</SelectItem>
                  <SelectItem value="enterprise">Enterprise</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </div>
        </PreviewBox>
      </Section>

      <Section title="States">
        <PreviewBox className="gap-4">
          <Select disabled>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Desabilitado" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="a">Opção A</SelectItem>
            </SelectContent>
          </Select>
        </PreviewBox>
      </Section>
    </PreviewLayout>
  );
}
