import type { Step } from '@/lib/types';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface LinkedListVisualizerProps {
  stepData: Step;
}

const getHighlightClasses = (index: number, highlights: Step['highlights']) => {
  if (highlights.head === index) return 'border-green-500 ring-4 ring-green-500/30';
  if (highlights.current === index) return 'border-accent ring-4 ring-accent/30';
  if (highlights.prev === index) return 'border-blue-400';
  if (highlights.next === index) return 'border-purple-400';
  return 'border-border';
};

export function LinkedListVisualizer({ stepData }: LinkedListVisualizerProps) {
  const { listState, highlights, description } = stepData;

  if (!listState) {
    return <div>No list data for this step.</div>;
  }

  return (
    <div className="w-full h-full flex flex-col justify-center items-center">
      <p className="text-center font-bold mb-4 min-h-[40px] px-4 text-lg">
        {description}
      </p>
      <div className="w-full flex items-center justify-center flex-wrap gap-x-12 gap-y-4 p-4">
        <AnimatePresence>
          {listState.map((node, index) => (
            <motion.div
              key={index}
              layout
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="flex items-center"
            >
              <div
                className={`w-16 h-16 bg-card border-2 rounded-md flex items-center justify-center font-bold text-lg transition-all duration-300 ${getHighlightClasses(index, highlights)}`}
              >
                {node.value}
              </div>
              {node.next !== null && (
                <motion.div
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-muted-foreground mx-2"
                >
                  <ArrowRight size={32} />
                </motion.div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
