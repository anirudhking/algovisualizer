import type { Step } from '@/lib/types';
import { motion, AnimatePresence } from 'framer-motion';

interface ArrayVisualizerProps {
  stepData: Step;
}

const getHighlightClasses = (index: number, highlights: Step['highlights']) => {
  if (highlights.found === index) return 'bg-green-500/80 border-green-400';
  if (highlights.swapped?.includes(index)) return 'bg-red-500/80 border-red-400';
  if (highlights.pivot === index) return 'bg-purple-500/80 border-purple-400';
  if (highlights.currentIndex === index) return 'border-yellow-400 ring-2 ring-yellow-400';
  if (highlights.compared?.includes(index)) return 'bg-accent/80 border-accent';
  if (highlights.sorted?.includes(index)) return 'bg-primary/70 border-primary';
  if (highlights.range?.includes(index)) return 'border-dashed border-muted-foreground';
  return 'bg-secondary border-border';
};

export function ArrayVisualizer({ stepData }: ArrayVisualizerProps) {
  const { arrayState, highlights, description } = stepData;

  if (!arrayState) {
    return <div>No array data available for this step.</div>;
  }
  
  return (
    <div className="w-full h-full flex flex-col justify-center items-center">
       <p className="text-center font-bold mb-4 min-h-[40px] px-4 text-lg">
        {description}
      </p>
      <div className="flex justify-center items-start min-h-[120px]">
        <AnimatePresence>
          <motion.div layout className="flex gap-2">
          {arrayState.map((value, index) => (
            <motion.div
              key={`${value}-${index}`} // Use value and index for a unique key
              layoutId={value.toString()} // Animate position changes based on value
              initial={{ opacity: 0, y: -20, scale: 0.8 }}
              animate={{ 
                opacity: 1, 
                y: 0, 
                scale: 1,
                transition: { type: 'spring', stiffness: 300, damping: 20 }
              }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ type: 'spring', stiffness: 200, damping: 25 }}
              className="flex flex-col items-center"
            >
              <div
                className={`w-16 h-16 rounded-md flex items-center justify-center text-2xl font-bold border-2 transition-colors duration-300 ${getHighlightClasses(index, highlights)}`}
              >
                <span className="text-foreground">{value}</span>
              </div>
              <span className="text-sm mt-2 text-muted-foreground">{index}</span>
            </motion.div>
          ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
