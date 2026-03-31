"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

interface ComponentTabsProps {
  specs: React.ReactNode;
  code: React.ReactNode;
}

export function ComponentTabs({ specs, code }: ComponentTabsProps) {
  const [tab, setTab] = useState<"specs" | "code">("specs");

  return (
    <div>
      {/* Tab bar */}
      <div className="mb-8 flex border-b border-border">
        {(["specs", "code"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={cn(
              "relative pb-3 pr-6 text-sm font-medium transition-colors",
              tab === t
                ? "text-foreground after:absolute after:bottom-0 after:left-0 after:right-6 after:h-0.5 after:bg-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {t === "specs" ? "Especificações" : "Código"}
          </button>
        ))}
      </div>

      {/* Content */}
      {tab === "specs" ? specs : code}
    </div>
  );
}
