"use client";

import Link from "next/link";

export function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 max-w-screen-2xl items-center justify-between px-4 sm:px-8">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center space-x-2 transition-opacity hover:opacity-80">
            <span className="text-2xl font-black tracking-tighter text-foreground">
              Car<span className="text-primary text-glow">Dekho</span>
              <span className="ml-0.5 text-xs font-bold uppercase tracking-widest text-muted-foreground/60">
                AI
              </span>
            </span>
          </Link>
          
          <div className="hidden md:flex ml-10 space-x-6">
            <Link 
              href="/dashboard" 
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              Dashboard
            </Link>
            <Link 
              href="/shortlist" 
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              Shortlist
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="h-9 w-9 rounded-full bg-muted animate-pulse" />
        </div>
      </div>
    </nav>
  );
}
