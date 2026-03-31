import { PreviewLayout, Section, PreviewBox } from "@/components/preview-layout";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { Info, Settings } from "lucide-react";

export default function TooltipPage() {
  return (
    <PreviewLayout
      title="Tooltip"
      description="Texto informativo exibido ao passar o mouse sobre um elemento."
    >
      <Section title="Positions">
        <PreviewBox className="gap-6">
          {(["top", "right", "bottom", "left"] as const).map((side) => (
            <Tooltip key={side}>
              <TooltipTrigger render={<Button variant="outline" size="sm" />}>
                {side.charAt(0).toUpperCase() + side.slice(1)}
              </TooltipTrigger>
              <TooltipContent side={side}>
                <p>Tooltip {side}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </PreviewBox>
      </Section>

      <Section title="On icons">
        <PreviewBox>
          <Tooltip>
            <TooltipTrigger render={<Button variant="ghost" size="icon" />}>
              <Info className="size-4" />
            </TooltipTrigger>
            <TooltipContent>
              <p>Mais informações</p>
            </TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger render={<Button variant="ghost" size="icon" />}>
              <Settings className="size-4" />
            </TooltipTrigger>
            <TooltipContent>
              <p>Configurações da conta</p>
            </TooltipContent>
          </Tooltip>
        </PreviewBox>
      </Section>
    </PreviewLayout>
  );
}
