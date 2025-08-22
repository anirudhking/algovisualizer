import type { Step } from '@/lib/types';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import React from 'react';

interface LinkedListVisualizerProps {
  stepData: Step;
}

const POINTER_COLORS: { [key: string]: string } = {
  head: 'bg-green-500/20 text-green-400 border-green-500',
  current: 'bg-orange-500/20 text-orange-400 border-orange-500',
  prev: 'bg-blue-500/20 text-blue-400 border-blue-500',
  next: 'bg-purple-500/20 text-purple-400 border-purple-500',
};

// A single pointer label like "head" or "current"
const Pointer = ({ name, yOffset }: { name: string; yOffset: number; }) => {
  const colorClasses = POINTER_COLORS[name] || 'bg-gray-500/20 text-gray-400';
  
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset > 0 ? yOffset + 20 : yOffset - 20 }}
      animate={{ opacity: 1, y: yOffset }}
      exit={{ opacity: 0, y: yOffset > 0 ? yOffset + 20 : yOffset - 20 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      className={`absolute flex flex-col items-center z-10`}
    >
      <span className={`px-2 py-1 text-xs font-mono rounded-md border ${colorClasses}`}>
        {name}
      </span>
      <div className={`w-px h-3 ${yOffset > 0 ? 'mt-0.5' : 'mb-0.5'} bg-border`} />
    </motion.div>
  );
};

// The arrow connecting two nodes or a node to NULL
const LinkArrow = () => {
  return (
    <motion.div 
      className="flex items-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{opacity: 0}}
      transition={{delay: 0.15}}
    >
      <ArrowRight className="text-primary mx-2" />
    </motion.div>
  );
};

export function LinkedListVisualizer({ stepData }: LinkedListVisualizerProps) {
  const { listState, highlights, description } = stepData;

  const getNodeClasses = (index: number) => {
    if (highlights.current === index) return 'border-orange-500 bg-orange-500/10 ring-2 ring-orange-500';
    if (highlights.prev === index) return 'border-blue-500 bg-blue-500/10';
    if (highlights.next === index) return 'border-purple-500 bg-purple-500/10';
    if (highlights.head === index) return 'border-green-500 bg-green-500/10';
    return 'border-border bg-secondary';
  };

  if (!listState) {
    return <div>No list data for this step.</div>;
  }

  const initialListStateForLayout = [
      { value: 'A', next: 1 },
      { value: 'B', next: 2 },
      { value: 'C', next: 3 },
      { value: 'D', next: null },
  ];
  
  // Create a stable mapping from node value to a unique ID for framer-motion
  const nodeIdMap = React.useMemo(() => {
    const map = new Map<string | number, string>();
    initialListStateForLayout.forEach((node) => {
      if (node) map.set(node.value, `node-${node.value}`);
    });
    map.set('NULL', 'node-null');
    return map;
  }, []); 


  const getPointersForIndex = (index: number | null) => {
    const pointers = [];
    if (highlights.head === index) pointers.push({ name: 'head', y: -50 });
    if (highlights.current === index) pointers.push({ name: 'current', y: -50 });
    if (highlights.prev === index) pointers.push({ name: 'prev', y: 60 });
    if (highlights.next === index) pointers.push({ name: 'next', y: 60 });
    return pointers;
  };
  
  const reversedListState = [...listState].reverse();
  const isReversed = highlights.head !== 0;

  const displayList = isReversed ? reversedListState : listState;

  return (
    <div className="w-full h-full flex flex-col justify-center items-center overflow-x-auto py-8">
      <p className="text-center font-bold mb-20 min-h-[40px] px-4 text-lg">
        {description}
      </p>

      <div className="relative w-full flex justify-center items-center min-h-[150px]">
        <AnimatePresence>
          {displayList.map((node, i) => {
            const originalIndex = listState.findIndex(n => n.value === node.value);
            const nodeId = nodeIdMap.get(node.value)!;
            const pointers = getPointersForIndex(originalIndex);
            
            return (
              <motion.div
                key={nodeId}
                layoutId={nodeId}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ type: 'spring', stiffness: 250, damping: 25 }}
                className="flex items-center"
              >
                {/* Node Box */}
                <div className={`relative w-20 h-20 rounded-md border-2 flex items-center justify-center text-xl font-bold transition-colors duration-300 ${getNodeClasses(originalIndex)}`}>
                  {/* Pointers associated with this node */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full flex justify-center">
                     {pointers.filter(p => p.y < 0).map(p => <Pointer key={p.name} name={p.name} yOffset={p.y} />)}
                  </div>
                   <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full flex justify-center">
                     {pointers.filter(p => p.y > 0).map(p => <Pointer key={p.name} name={p.name} yOffset={p.y} />)}
                  </div>
                  <span>{node.value}</span>
                </div>
                
                {/* Arrow to next node */}
                {(isReversed ? i > 0 : i < displayList.length - 1) && <LinkArrow />}

              </motion.div>
            );
          })}

          {/* Visual NULL node */}
          <motion.div
            key="node-null"
            layoutId="node-null"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            transition={{ type: 'spring', stiffness: 250, damping: 25 }}
            className="flex items-center"
          >
             <div className="relative w-20 h-20 rounded-md border-2 border-dashed border-border/50 flex items-center justify-center text-muted-foreground font-mono">
                 {/* Pointers associated with NULL */}
                 <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full flex justify-center">
                    {getPointersForIndex(null).filter(p => p.y < 0).map(p => <Pointer key={p.name} name={p.name} yOffset={p.y} />)}
                 </div>
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full flex justify-center">
                    {getPointersForIndex(null).filter(p => p.y > 0).map(p => <Pointer key={p.name} name={p.name} yOffset={p.y} />)}
                 </div>
               NULL
             </div>
          </motion.div>

        </AnimatePresence>
      </div>
    </div>
  );
}
