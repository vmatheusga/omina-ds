export interface NavItem {
  title: string;
  href: string;
  description?: string;
  badge?: string;
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

export const navGroups: NavGroup[] = [
  {
    title: "Fundações",
    items: [
      { title: "Cores", href: "/fundacoes/cores", description: "Tokens semânticos de cor com suporte a light e dark mode" },
      { title: "Tipografia", href: "/fundacoes/tipografia", description: "Escala tipográfica Inter — text-2xs até text-6xl" },
    ],
  },
  {
    title: "Inputs",
    items: [
      { title: "Button", href: "/componentes/button", description: "Ação principal com variantes de estilo e tamanho" },
      { title: "Button Group", href: "/componentes/button-group", description: "Agrupamento de botões relacionados" },
      { title: "Checkbox", href: "/componentes/checkbox", description: "Controle de seleção booleana" },
      { title: "Date Picker", href: "/componentes/date-picker", description: "Campo para entrada de data com calendário" },
      { title: "Drop Zone", href: "/componentes/drop-zone", description: "Área para upload de arquivos por arrastar e soltar" },
      { title: "Icon Button", href: "/componentes/icon-button", description: "Botão apenas com ícone" },
      { title: "Input", href: "/componentes/input", description: "Campo de texto para entrada de dados" },
      { title: "Radio Group", href: "/componentes/radio-group", description: "Seleção exclusiva dentro de um grupo de opções" },
      { title: "Select", href: "/componentes/select", description: "Campo de seleção de opção única com dropdown" },
      { title: "Slider", href: "/componentes/slider", description: "Controle deslizante para seleção de valor em um intervalo" },
      { title: "Switch", href: "/componentes/switch", description: "Controle de alternância on/off" },
      { title: "Textarea", href: "/componentes/textarea", description: "Campo de texto de múltiplas linhas" },
      { title: "Toggle", href: "/componentes/toggle", description: "Botão de alternância com estado ativo/inativo" },
    ],
  },
  {
    title: "Feedback",
    items: [
      { title: "Alert", href: "/componentes/alert", description: "Mensagens de feedback contextual" },
      { title: "Alert Dialog", href: "/componentes/alert-dialog", description: "Dialog de confirmação para ações destrutivas" },
      { title: "Badge", href: "/componentes/badge", description: "Indicador visual para status e categorias" },
      { title: "Dialog", href: "/componentes/dialog", description: "Modal para ações que requerem foco do usuário" },
      { title: "Empty", href: "/componentes/empty", description: "Estado vazio para listas e tabelas sem dados" },
      { title: "Progress", href: "/componentes/progress", description: "Barra de progresso para tarefas em andamento" },
      { title: "Skeleton", href: "/componentes/skeleton", description: "Placeholder durante carregamento de conteúdo" },
      { title: "Sonner", href: "/componentes/sonner", description: "Notificações toast não intrusivas" },
      { title: "Spinner", href: "/componentes/spinner", description: "Indicador de carregamento circular" },
      { title: "Tooltip", href: "/componentes/tooltip", description: "Texto informativo ao passar o mouse" },
    ],
  },
  {
    title: "Layout",
    items: [
      { title: "Accordion", href: "/componentes/accordion", description: "Seções expansíveis para conteúdo hierárquico" },
      { title: "Card", href: "/componentes/card", description: "Contêiner de superfície para conteúdo relacionado" },
      { title: "Divider", href: "/componentes/divider", description: "Separador visual horizontal ou vertical" },
      { title: "Resizable", href: "/componentes/resizable", description: "Painéis redimensionáveis pelo usuário" },
      { title: "Scroll Area", href: "/componentes/scroll-area", description: "Área de scroll customizada" },
      { title: "Sheet", href: "/componentes/sheet", description: "Painel lateral deslizante" },
      { title: "Table", href: "/componentes/table", description: "Tabela de dados estruturados" },
      { title: "Tabs", href: "/componentes/tabs", description: "Navegação por abas para organizar conteúdo" },
    ],
  },
  {
    title: "Navegação",
    items: [
      { title: "Breadcrumb", href: "/componentes/breadcrumb", description: "Trilha de navegação hierárquica" },
      { title: "Command", href: "/componentes/command", description: "Paleta de comandos com busca" },
      { title: "Dropdown Menu", href: "/componentes/dropdown-menu", description: "Menu contextual com opções" },
      { title: "Navigation Menu", href: "/componentes/navigation-menu", description: "Menu de navegação principal" },
      { title: "Pagination", href: "/componentes/pagination", description: "Controle de navegação entre páginas" },
      { title: "Popover", href: "/componentes/popover", description: "Conteúdo flutuante ancorado a um elemento" },
      { title: "Sidebar", href: "/componentes/sidebar", description: "Navegação lateral da aplicação" },
    ],
  },
  {
    title: "Dados",
    items: [
      { title: "Avatar", href: "/componentes/avatar", description: "Representação visual do usuário" },
      { title: "Carousel", href: "/componentes/carousel", description: "Sequência de itens navegável" },
      { title: "Item", href: "/componentes/item", description: "Linha de item para listas e menus" },
      { title: "Kbd", href: "/componentes/kbd", description: "Representação visual de teclas de teclado" },
      { title: "Label", href: "/componentes/label", description: "Rótulo para campos de formulário" },
    ],
  },
];

export const topNavLinks = [
  { title: "Introdução", href: "/introducao" },
  { title: "Fundações", href: "/fundacoes/cores" },
  { title: "Componentes", href: "/componentes/button" },
];

export function getAllNavItems(): NavItem[] {
  return navGroups.flatMap((g) => g.items);
}
