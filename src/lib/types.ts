export type AlgorithmTopic = "Searching" | "Sorting" | "Linked Lists";
export type Language = "javascript" | "c" | "cpp";

export type CodeSnippets = {
  [key in Language]?: string;
};

export interface Step {
  line: number;
  description: string;
  // State of the data structure at this step
  arrayState?: number[];
  listState?: { value: number | string; next: number | null }[];
  // What to highlight in the visualization
  highlights: {
    // For arrays
    compared?: number[];
    swapped?: number[];
    sorted?: number[];
    found?: number;
    pivot?: number;
    left?: number;
    right?: number;
    currentIndex?: number;

    // For linked lists
    current?: number;
    prev?: number;
    next?: number;
    head?: number;
  };
}

export interface Algorithm {
  name: string;
  topic: AlgorithmTopic;
  description: string;
  code: CodeSnippets;
  steps: Step[];
}

export interface Algorithms {
  [key: string]: Algorithm;
}
