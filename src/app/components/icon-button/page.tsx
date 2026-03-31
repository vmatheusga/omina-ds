import { PreviewLayout, Section, PreviewBox } from "@/components/preview-layout";
import { IconButton } from "@/components/ui/icon-button";
import { Heart, Search, Settings, Trash2, X } from "lucide-react";

export default function IconButtonPage() {
  return (
    <PreviewLayout
      title="Icon Button"
      description="Botão apenas com ícone, com variantes e tamanhos."
    >
      <Section title="Variants">
        <PreviewBox>
          <IconButton variant="default" aria-label="Configurações">
            <Settings className="size-4" />
          </IconButton>
          <IconButton variant="secondary" aria-label="Pesquisar">
            <Search className="size-4" />
          </IconButton>
          <IconButton variant="outline" aria-label="Fechar">
            <X className="size-4" />
          </IconButton>
          <IconButton variant="ghost" aria-label="Curtir">
            <Heart className="size-4" />
          </IconButton>
          <IconButton variant="destructive" aria-label="Excluir">
            <Trash2 className="size-4" />
          </IconButton>
        </PreviewBox>
      </Section>

      <Section title="Sizes">
        <PreviewBox>
          <IconButton size="sm" aria-label="Small">
            <Settings className="size-3" />
          </IconButton>
          <IconButton size="md" aria-label="Medium">
            <Settings className="size-4" />
          </IconButton>
          <IconButton size="lg" aria-label="Large">
            <Settings className="size-4" />
          </IconButton>
          <IconButton size="xl" aria-label="Extra Large">
            <Settings className="size-5" />
          </IconButton>
        </PreviewBox>
      </Section>

      <Section title="States">
        <PreviewBox>
          <IconButton variant="ghost" disabled aria-label="Disabled">
            <Settings className="size-4" />
          </IconButton>
          <IconButton variant="outline" disabled aria-label="Disabled outline">
            <X className="size-4" />
          </IconButton>
        </PreviewBox>
      </Section>
    </PreviewLayout>
  );
}
