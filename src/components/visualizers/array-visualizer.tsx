import type { Step } from '@/lib/types';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

interface ArrayVisualizerProps {
  stepData: Step;
}

const getHighlightClasses = (index: number, highlights: Step['highlights']) => {
  if (highlights.found === index) return 'bg-green-500/80 border-green-400';
  if (highlights.swapped?.includes(index)) return 'bg-red-500/80 border-red-400';
  if (highlights.compared?.includes(index)) return 'bg-accent/80 border-accent';
  if (highlights.pivot === index) return 'bg-purple-500/80 border-purple-400';
  if (highlights.sorted?.includes(index)) return 'bg-primary/70 border-primary';
  return 'bg-secondary border-border';
};

const AnimatedText = ({ text }: { text: string }) => {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    setDisplayedText('');
    let i = 0;
    const interval = setInterval(() => {
      setDisplayedText(prev => prev + text[i]);
      i++;
      if (i >= text.length) {
        clearInterval(interval);
      }
    }, 50);
    return () => clearInterval(interval);
  }, [text]);

  return <AnimatePresence>
    <motion.h3 
        key={text}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl font-bold text-center mb-6 h-8"
    >
        {displayedText}
    </motion.h3>
  </AnimatePresence>;
};

export function ArrayVisualizer({ stepData }: ArrayVisualizerProps) {
  const { arrayState, highlights, description } = stepData;

  if (!arrayState) {
    return <div>No array data available for this step.</div>;
  }
  
  return (
    <div className="w-full h-64 flex flex-col justify-center items-center pt-10">
      <AnimatedText text={description} />
      <div className="flex justify-center items-start">
        <AnimatePresence>
          <motion.div layout className="flex gap-2">
          {arrayState.map((value, index) => (
            <motion.div
              key={value} // Using value as key helps framer-motion track elements
              layoutId={value.toString()} // Animate position changes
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
