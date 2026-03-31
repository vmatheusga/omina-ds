"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";
import { CommandSearch } from "./command-search";
import { topNavLinks } from "@/lib/nav";

export function TopNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 flex h-14 w-full items-center border-b border-border bg-background/95 backdrop-blur">
      <div className="flex w-full items-center px-6 gap-6">
        {/* Logo */}
        <Link href="/introducao" className="flex items-center gap-2.5 shrink-0">
          <div className="flex size-7 items-center justify-center rounded-md bg-brand">
            <span className="text-xs font-bold text-white">O</span>
          </div>
          <span className="font-semibold tracking-tight">Omnia</span>
          <span className="rounded bg-info/10 px-1.5 py-0.5 text-[10px] font-semibold text-info">DS</span>
        </Link>

        {/* Nav links */}
        <nav className="hidden items-center gap-1 md:flex">
          {topNavLinks.map((link) => {
            const isActive = pathname.startsWith(link.href.split("/")[1] ? `/${link.href.split("/")[1]}` : link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "relative px-3 py-1.5 text-sm font-medium transition-colors",
                  isActive
                    ? "text-foreground after:absolute after:bottom-[-17px] after:left-0 after:right-0 after:h-0.5 after:bg-foreground"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {link.title}
              </Link>
            );
          })}
        </nav>

        {/* Right side */}
        <div className="ml-auto flex items-center gap-3">
          <CommandSearch />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
