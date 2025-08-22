import type { Algorithm, Step } from '@/lib/types';
import { ArrayVisualizer } from '@/components/visualizers/array-visualizer';
import { LinkedListVisualizer } from '@/components/visualizers/linked-list-visualizer';

interface AlgoVisualizerContainerProps {
  algorithm: Algorithm;
  stepData: Step;
}

export function AlgoVisualizerContainer({ algorithm, stepData }: AlgoVisualizerContainerProps) {
  switch (algorithm.topic) {
    case 'Sorting':
    case 'Searching':
      return <ArrayVisualizer stepData={stepData} />;
    case 'Linked Lists':
      return <LinkedListVisualizer stepData={stepData} />;
    default:
      return <div className="text-muted-foreground">No visualizer available for this topic.</div>;
  }
}
