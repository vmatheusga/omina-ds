import { PreviewLayout, Section } from "@/components/preview-layout";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const users = [
  { name: "Victor Amaral", email: "victor@omnia.com", role: "Admin", status: "Ativo" },
  { name: "Ana Silva",     email: "ana@omnia.com",    role: "Editor", status: "Ativo" },
  { name: "Pedro Costa",  email: "pedro@omnia.com",  role: "Viewer", status: "Inativo" },
  { name: "Maria Santos", email: "maria@omnia.com",  role: "Editor", status: "Ativo" },
  { name: "João Lima",    email: "joao@omnia.com",   role: "Viewer", status: "Pendente" },
];

const statusVariant: Record<string, string> = {
  Ativo: "bg-success-subtle text-success-subtle-foreground",
  Inativo: "bg-muted text-muted-foreground",
  Pendente: "bg-warning-subtle text-warning-subtle-foreground",
};

export default function TablePage() {
  return (
    <PreviewLayout
      title="Table"
      description="Tabela de dados estruturados com cabeçalho e corpo."
    >
      <Section title="Default">
        <div className="rounded-lg border border-border overflow-hidden">
          <Table>
            <TableCaption className="pb-4">Lista de usuários da plataforma</TableCaption>
            <TableHeader>
              <TableRow>
                <TableHead>Nome</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Perfil</TableHead>
                <TableHead className="text-right">Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.map((user) => (
                <TableRow key={user.email}>
                  <TableCell className="font-medium">{user.name}</TableCell>
                  <TableCell className="text-muted-foreground">{user.email}</TableCell>
                  <TableCell>{user.role}</TableCell>
                  <TableCell className="text-right">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${statusVariant[user.status]}`}
                    >
                      {user.status}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Section>
    </PreviewLayout>
  );
}
