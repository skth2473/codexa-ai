'use client';

import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { AlertCircle, Lightbulb, BookOpen } from 'lucide-react';

interface AnalysisOutputProps {
  explanation: string;
  bugs: string;
  improvements: string;
  isLoading: boolean;
}

export function AnalysisOutput({
  explanation,
  bugs,
  improvements,
  isLoading,
}: AnalysisOutputProps) {
  const hasContent = explanation || bugs || improvements;

  if (isLoading) {
    return (
      <div className="flex flex-col h-full items-center justify-center gap-3 px-4">
        <div className="w-8 h-8 border-3 border-accent border-t-transparent rounded-full animate-spin" />
        <p className="text-muted-foreground text-sm">Analyzing your code...</p>
      </div>
    );
  }

  if (!hasContent) {
    return (
      <div className="flex flex-col h-full items-center justify-center gap-3 px-4">
        <BookOpen className="w-12 h-12 text-muted-foreground/40" />
        <p className="text-muted-foreground text-sm">Paste code and click "Analyze" to get started</p>
      </div>
    );
  }

  return (
    <Tabs defaultValue="explanation" className="flex flex-col h-full">
      <TabsList className="w-full justify-start rounded-none border-b bg-transparent">
        <TabsTrigger value="explanation" className="gap-2">
          <BookOpen className="w-4 h-4" />
          Explanation
        </TabsTrigger>
        <TabsTrigger value="bugs" className="gap-2">
          <AlertCircle className="w-4 h-4" />
          Bugs
        </TabsTrigger>
        <TabsTrigger value="improvements" className="gap-2">
          <Lightbulb className="w-4 h-4" />
          Improvements
        </TabsTrigger>
      </TabsList>

      <div className="flex-1 overflow-y-auto">
        <TabsContent value="explanation" className="p-4 m-0">
          {explanation ? (
            <div className="prose prose-invert max-w-none text-sm">
              <p className="text-foreground leading-relaxed whitespace-pre-wrap">{explanation}</p>
            </div>
          ) : (
            <p className="text-muted-foreground text-sm">No explanation available</p>
          )}
        </TabsContent>

        <TabsContent value="bugs" className="p-4 m-0">
          {bugs ? (
            <div className="space-y-3">
              <div className="text-foreground leading-relaxed whitespace-pre-wrap text-sm">
                {bugs}
              </div>
            </div>
          ) : (
            <p className="text-muted-foreground text-sm">No bugs detected</p>
          )}
        </TabsContent>

        <TabsContent value="improvements" className="p-4 m-0">
          {improvements ? (
            <div className="space-y-3">
              <div className="text-foreground leading-relaxed whitespace-pre-wrap text-sm">
                {improvements}
              </div>
            </div>
          ) : (
            <p className="text-muted-foreground text-sm">No suggestions available</p>
          )}
        </TabsContent>
      </div>
    </Tabs>
  );
}
