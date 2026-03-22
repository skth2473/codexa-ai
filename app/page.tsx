'use client';

import { useState } from 'react';
import { ResizableHandle, ResizablePanel, ResizablePanelGroup } from '@/components/ui/resizable';
import { Header } from '@/components/header';
import { CodeEditor } from '@/components/code-editor';
import { AnalysisOutput } from '@/components/analysis-output';

export default function Page() {
  const [code, setCode] = useState('');
  const [explanation, setExplanation] = useState('');
  const [bugs, setBugs] = useState('');
  const [improvements, setImprovements] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAnalyze = async () => {
    if (!code.trim()) return;

    setIsLoading(true);
    try {
      // Simulated API call - replace with actual backend call
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Mock response
      setExplanation(
        'This function implements a recursive factorial calculation. It takes an integer n as input and returns n! (n factorial). The base case returns 1 when n is 0 or 1, and the recursive case multiplies n by the factorial of n-1.'
      );

      setBugs(
        'Potential Issues:\n\n1. No input validation - negative numbers will cause infinite recursion\n2. Stack overflow risk for large numbers (n > 10000)\n3. No error handling for non-integer inputs'
      );

      setImprovements(
        'Optimization Suggestions:\n\n1. Add input validation to check for non-negative integers\n2. Consider using iterative approach for better performance\n3. Implement memoization if factorial is called multiple times\n4. Add JSDoc comments for better documentation'
      );
    } catch (error) {
      console.error('Analysis failed:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-screen bg-background dark:bg-background">
      <Header />

      <div className="flex-1 overflow-hidden">
        <ResizablePanelGroup direction="horizontal">
          <ResizablePanel defaultSize={50} minSize={30}>
            <CodeEditor
              code={code}
              setCode={setCode}
              isLoading={isLoading}
              onAnalyze={handleAnalyze}
            />
          </ResizablePanel>

          <ResizableHandle className="w-1 bg-border/30 hover:bg-accent/30 transition-colors" />

          <ResizablePanel defaultSize={50} minSize={30}>
            <div className="flex flex-col h-full bg-card dark:bg-card border-l border-border/50">
              <AnalysisOutput
                explanation={explanation}
                bugs={bugs}
                improvements={improvements}
                isLoading={isLoading}
              />
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  );
}
