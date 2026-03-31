import { TopNav } from "@/components/docs/top-nav";
import { DocsSidebar } from "@/components/docs/sidebar";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <TopNav />
      <div className="flex">
        {/* Sidebar */}
        <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-60 shrink-0 overflow-y-auto border-r border-border lg:block">
          <DocsSidebar />
        </aside>

        {/* Main content */}
        <main className="min-w-0 flex-1 px-8 py-10 max-w-4xl">
          {children}
        </main>
      </div>
    </div>
  );
}
