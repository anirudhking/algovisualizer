import type { Step } from '@/lib/types';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

interface LinkedListVisualizerProps {
  stepData: Step;
}

const getHighlightClasses = (index: number, highlights: Step['highlights']) => {
  if (highlights.head === index) return 'bg-green-500/30 border-green-500';
  if (highlights.current === index) return 'bg-accent/30 border-accent';
  if (highlights.prev === index) return 'bg-blue-400/30 border-blue-400';
  if (highlights.next === index) return 'bg-purple-400/30 border-purple-400';
  return 'bg-secondary border-border';
};

export function LinkedListVisualizer({ stepData }: LinkedListVisualizerProps) {
  const { listState, highlights, description } = stepData;

  if (!listState) {
    return <div>No list data for this step.</div>;
  }

  return (
    <div className="w-full h-full flex flex-col justify-center items-center">
      <p className="text-center font-bold mb-8 min-h-[40px] px-4 text-lg">
        {description}
      </p>
      <div className="w-full flex items-center justify-center p-4 overflow-x-auto">
        <div className="flex items-center">
          <AnimatePresence>
            {listState.map((node, index) => (
              <motion.div
                key={node.value}
                layoutId={`node-${node.value}`}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className="flex items-center"
              >
                <div
                  className={`w-20 h-20 bg-card border-2 flex items-center justify-center font-bold text-xl transition-colors duration-300 rounded-lg shadow-md ${getHighlightClasses(
                    index,
                    highlights
                  )}`}
                >
                  {node.value}
                </div>
                {node.next !== null && (
                  <motion.div
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-muted-foreground mx-3 flex items-center"
                  >
                    <div className="w-8 h-1 bg-border"></div>
                    <ArrowRight size={24} className="-ml-1 text-border" />
                  </motion.div>
                )}
              </motion.div>
            ))}
             <motion.div
                key="null"
                layout
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
                className="text-muted-foreground text-lg font-mono ml-3"
              >
                NULL
              </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
