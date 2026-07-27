"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-md border-b border-border">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-bold text-foreground hover:text-primary transition-colors"
        >
          <span className="text-2xl">🏗️</span>
          <span>BuiltStory</span>
        </Link>

        <div className="flex items-center gap-6">
          <Link
            href="/create"
            className={`text-sm font-medium transition-colors ${
              pathname === "/create"
                ? "text-primary"
                : "text-muted hover:text-foreground"
            }`}
          >
            Create
          </Link>
          <Link
            href="/stories"
            className={`text-sm font-medium transition-colors ${
              pathname === "/stories"
                ? "text-primary"
                : "text-muted hover:text-foreground"
            }`}
          >
            My Stories
          </Link>
        </div>
      </nav>
    </header>
  );
}
