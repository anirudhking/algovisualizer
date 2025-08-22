import type { Step } from '@/lib/types';
import { motion, AnimatePresence } from 'framer-motion';

interface ArrayVisualizerProps {
  stepData: Step;
}

const getBackgroundColor = (index: number, highlights: Step['highlights']) => {
  if (highlights.found === index) return 'bg-green-500';
  if (highlights.swapped?.includes(index)) return 'bg-red-500';
  if (highlights.compared?.includes(index)) return 'bg-accent';
  if (highlights.pivot === index) return 'bg-purple-500';
  if (highlights.sorted?.includes(index)) return 'bg-primary/70';
  return 'bg-secondary';
};

export function ArrayVisualizer({ stepData }: ArrayVisualizerProps) {
  const { arrayState, highlights } = stepData;

  if (!arrayState) {
    return <div>No array data available for this step.</div>;
  }

  const maxValue = Math.max(...arrayState);

  return (
    <div className="w-full h-64 flex justify-center items-end gap-1 px-4">
      <AnimatePresence>
        {arrayState.map((value, index) => (
          <motion.div
            key={index}
            layout
            initial={{ opacity: 0, y: 50 }}
            animate={{
              opacity: 1,
              y: 0,
              height: `${(value / maxValue) * 100}%`,
              backgroundColor: getBackgroundColor(index, highlights),
            }}
            exit={{ opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            className="w-full rounded-t-md flex items-start justify-center text-xs font-bold text-secondary-foreground pt-1"
          >
            <span className="mix-blend-difference text-white">{value}</span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
