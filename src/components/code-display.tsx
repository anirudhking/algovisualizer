import React from 'react';

interface CodeDisplayProps {
  code: string;
  highlightedLine: number;
}

export function CodeDisplay({ code, highlightedLine }: CodeDisplayProps) {
  const lines = code.split('\n');

  return (
    <div className="bg-muted/50 rounded-lg p-4 font-code text-sm overflow-x-auto">
      <pre>
        <code>
          {lines.map((line, index) => {
            const isHighlighted = (index + 1) === highlightedLine;
            return (
              <div
                key={index}
                className={`flex items-start transition-colors duration-300 ${isHighlighted ? 'bg-primary/20' : ''}`}
              >
                <span className="text-right w-8 pr-4 text-muted-foreground select-none">
                  {index + 1}
                </span>
                <span className="flex-1 whitespace-pre-wrap">{line}</span>
              </div>
            );
          })}
        </code>
      </pre>
    </div>
  );
}
