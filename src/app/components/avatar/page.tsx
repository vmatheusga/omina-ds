import { PreviewLayout, Section, PreviewBox } from "@/components/preview-layout";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function AvatarPage() {
  return (
    <PreviewLayout
      title="Avatar"
      description="Representação visual do usuário com suporte a imagem e fallback."
    >
      <Section title="Sizes">
        <PreviewBox>
          {["size-6", "size-8", "size-10", "size-12", "size-16"].map((s) => (
            <Avatar key={s} className={s}>
              <AvatarImage src="https://github.com/shadcn.png" alt="Avatar" />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
          ))}
        </PreviewBox>
      </Section>

      <Section title="Fallback">
        <PreviewBox>
          <Avatar>
            <AvatarFallback>JD</AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback className="bg-brand text-brand-foreground">
              VM
            </AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback className="bg-info text-info-foreground">
              AB
            </AvatarFallback>
          </Avatar>
          <Avatar>
            <AvatarFallback className="bg-success text-success-foreground">
              PQ
            </AvatarFallback>
          </Avatar>
        </PreviewBox>
      </Section>

      <Section title="Group">
        <PreviewBox>
          <div className="flex -space-x-2">
            {["JD", "VM", "AB", "PQ", "+3"].map((initials, i) => (
              <Avatar key={i} className="size-8 border-2 border-background">
                <AvatarFallback className="text-xs">{initials}</AvatarFallback>
              </Avatar>
            ))}
          </div>
        </PreviewBox>
      </Section>
    </PreviewLayout>
  );
}
