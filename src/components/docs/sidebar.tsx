"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { navGroups } from "@/lib/nav";

export function DocsSidebar() {
  const pathname = usePathname();

  // Find which group is active to expand it by default
  const defaultOpen = navGroups.reduce<Record<string, boolean>>((acc, group) => {
    const isActive = group.items.some((item) => pathname.startsWith(item.href));
    acc[group.title] = isActive;
    return acc;
  }, {});

  const [open, setOpen] = useState<Record<string, boolean>>(defaultOpen);

  function toggle(title: string) {
    setOpen((prev) => ({ ...prev, [title]: !prev[title] }));
  }

  return (
    <nav className="flex flex-col gap-0.5 py-6">
      <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        Componentes
      </p>

      {navGroups.map((group) => {
        const isGroupOpen = open[group.title] ?? false;

        return (
          <div key={group.title}>
            {/* Group header */}
            <button
              onClick={() => toggle(group.title)}
              className="flex w-full items-center justify-between rounded-md px-3 py-1.5 text-sm font-medium text-foreground transition-colors hover:bg-accent"
            >
              {group.title}
              {isGroupOpen ? (
                <ChevronDown className="size-3.5 text-muted-foreground" />
              ) : (
                <ChevronRight className="size-3.5 text-muted-foreground" />
              )}
            </button>

            {/* Group items */}
            {isGroupOpen && (
              <div className="ml-2 mt-0.5 flex flex-col gap-0.5 border-l border-border pl-3 mb-1">
                {group.items.map((item) => {
                  const isActive = pathname === item.href || pathname.startsWith(item.href + "/");
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "rounded-md px-2 py-1.5 text-sm transition-colors",
                        isActive
                          ? "bg-accent font-semibold text-foreground"
                          : "text-muted-foreground hover:bg-accent hover:text-foreground"
                      )}
                    >
                      {item.title}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}
