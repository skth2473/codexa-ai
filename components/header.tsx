'use client';

import { Code2 } from 'lucide-react';

export function Header() {
  return (
    <header className="border-b border-border/50 bg-card dark:bg-card px-6 py-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent to-primary/80 flex items-center justify-center">
          <Code2 className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-foreground">CodeExplain</h1>
          <p className="text-xs text-muted-foreground">AI-powered code analysis & insights</p>
        </div>
      </div>
    </header>
  );
}
