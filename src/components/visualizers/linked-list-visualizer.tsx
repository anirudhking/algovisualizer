import type { Step } from '@/lib/types';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import React from 'react';

interface LinkedListVisualizerProps {
  stepData: Step;
}

const POINTER_COLORS = {
  head: 'bg-green-500/20 text-green-400 border-green-500',
  current: 'bg-orange-500/20 text-orange-400 border-orange-500',
  prev: 'bg-blue-500/20 text-blue-400 border-blue-500',
  next: 'bg-purple-500/20 text-purple-400 border-purple-500',
};

// A single pointer label like "head" or "current"
const Pointer = ({ name, targetId, yOffset }: { name: string; targetId: string; yOffset: number; }) => {
  const colorClasses = POINTER_COLORS[name as keyof typeof POINTER_COLORS] || 'bg-gray-500/20 text-gray-400';
  
  return (
    <motion.div
      layoutId={`pointer-${name}`}
      initial={{ opacity: 0, y: yOffset, x: -50 }}
      animate={{ opacity: 1, y: yOffset }}
      exit={{ opacity: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      className={`absolute flex flex-col items-center z-10`}
    >
      <span className={`px-2 py-1 text-xs font-mono rounded-md border ${colorClasses}`}>
        {name}
      </span>
      <div className="w-px h-3 bg-border" />
    </motion.div>
  );
};

// The arrow connecting two nodes
const LinkArrow = ({ fromId, toId }: { fromId: string; toId: string | null; }) => {
  if (toId === null) {
    // Arrow to NULL
    return (
       <motion.div layoutId={`arrow-${fromId}`} className="flex items-center">
         <ArrowRight className="text-primary mx-2" />
         <span className="text-muted-foreground font-mono">NULL</span>
       </motion.div>
    );
  }

  // Animate arrow direction change during reversal
  return (
    <motion.div layoutId={`arrow-${fromId}-to-${toId}`} initial={{opacity: 0}} animate={{opacity: 1}} transition={{delay: 0.3}}>
       <ArrowRight className="text-primary mx-2" />
    </motion.div>
  );
};

export function LinkedListVisualizer({ stepData }: LinkedListVisualizerProps) {
  const { listState, highlights, description } = stepData;

  const getNodeClasses = (index: number) => {
    if (highlights.current === index) return 'border-orange-500 bg-orange-500/10';
    if (highlights.prev === index) return 'border-blue-500 bg-blue-500/10';
    if (highlights.next === index) return 'border-purple-500 bg-purple-500/10';
    return 'border-border bg-secondary';
  };

  if (!listState) {
    return <div>No list data for this step.</div>;
  }

  // Create a stable mapping from node value to a unique ID for framer-motion
  const nodeIdMap = React.useMemo(() => {
    const map = new Map<string | number, string>();
    listState.forEach((node, index) => {
      map.set(node.value, `node-${node.value}`);
    });
    return map;
  }, []);

  const getPointerTargetId = (index: number | undefined | null) => {
    if (index === undefined || index === null) return 'null-pointer';
    const node = listState[index];
    return node ? nodeIdMap.get(node.value) ?? 'null-pointer' : 'null-pointer';
  };

  const reversedOrderList = highlights.head !== undefined && highlights.head > 0 
    ? [...listState].reverse() 
    : listState;

  return (
    <div className="w-full h-full flex flex-col justify-center items-center">
      <p className="text-center font-bold mb-16 min-h-[40px] px-4 text-lg">
        {description}
      </p>

      <div className="relative w-full flex justify-center items-center min-h-[150px]">
        <AnimatePresence>
          {reversedOrderList.map((node, index) => {
            const originalIndex = listState.findIndex(n => n.value === node.value);
            const nodeId = nodeIdMap.get(node.value)!;
            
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
                  {highlights.head === originalIndex && <Pointer name="head" targetId={nodeId} yOffset={-40} />}
                  {highlights.current === originalIndex && <Pointer name="current" targetId={nodeId} yOffset={-40} />}
                  {highlights.prev === originalIndex && <Pointer name="prev" targetId={nodeId} yOffset={55} />}
                  {highlights.next === originalIndex && <Pointer name="next" targetId={nodeId} yOffset={55} />}

                  <span>{node.value}</span>
                </div>
                
                {/* Arrow to next node */}
                <LinkArrow fromId={nodeId} toId={node.next !== null ? getPointerTargetId(node.next) : null} />
              </motion.div>
            );
          })}
        </AnimatePresence>

        {/* Placeholder for NULL pointers */}
        <motion.div layoutId="null-pointer" className="relative w-1 h-1">
            {highlights.prev === null && <Pointer name="prev" targetId="null-pointer" yOffset={55} />}
        </motion.div>
      </div>
    </div>
  );
}
