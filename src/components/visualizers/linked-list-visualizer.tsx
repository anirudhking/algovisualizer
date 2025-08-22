import type { Step } from '@/lib/types';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import React, { useMemo, useRef, useEffect } from 'react';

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


export function LinkedListVisualizer({ stepData }: LinkedListVisualizerProps) {
  const { listState, highlights, description } = stepData;
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);

  // The state of the list at the beginning to maintain stable layout IDs
  const initialListStateForLayout = useMemo(() => listState, []);

  const nodeIdMap = React.useMemo(() => {
    const map = new Map<string | number, string>();
    initialListStateForLayout?.forEach((node) => {
      if (node) map.set(node.value, `node-${node.value}`);
    });
    map.set('NULL', 'node-null');
    return map;
  }, [initialListStateForLayout]);


  const getPointersForIndex = (index: number | null) => {
    const pointers = [];
    if (highlights.head === index) pointers.push({ name: 'head', y: -50 });
    if (highlights.current === index) pointers.push({ name: 'current', y: -50 });
    if (highlights.prev === index) pointers.push({ name: 'prev', y: 60 });
    if (highlights.next === index) pointers.push({ name: 'next', y: 60 });
    return pointers;
  };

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

  return (
    <div className="w-full h-full flex flex-col justify-center items-center overflow-x-auto py-8">
      <p className="text-center font-bold mb-20 min-h-[40px] px-4 text-lg">
        {description}
      </p>

       <div className="relative w-full flex justify-center items-center min-h-[150px] gap-12">
        <AnimatePresence>
          {listState.map((node, i) => {
            const nodeId = nodeIdMap.get(node.value)!;
            const pointers = getPointersForIndex(i);
            
            return (
              <motion.div
                key={nodeId}
                layoutId={nodeId}
                ref={el => nodeRefs.current[i] = el}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ type: 'spring', stiffness: 250, damping: 25 }}
                className="flex items-center"
              >
                {/* Node Box */}
                <div className={`relative w-20 h-20 rounded-md border-2 flex items-center justify-center text-xl font-bold transition-colors duration-300 ${getNodeClasses(i)}`}>
                   {/* Pointers associated with this node */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full flex justify-center">
                     {pointers.filter(p => p.y < 0).map(p => <Pointer key={p.name} name={p.name} yOffset={p.y} />)}
                  </div>
                   <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full flex justify-center">
                     {pointers.filter(p => p.y > 0).map(p => <Pointer key={p.name} name={p.name} yOffset={p.y} />)}
                  </div>
                  <span>{node.value}</span>
                </div>
              </motion.div>
            );
          })}

          {/* Visual NULL node */}
          <motion.div
            key="node-null"
            layoutId="node-null"
            ref={el => nodeRefs.current[listState.length] = el}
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
        
        {/* SVG for drawing arrows */}
        <svg className="absolute top-0 left-0 w-full h-full pointer-events-none" style={{zIndex: -1}}>
          <defs>
              <marker
                  id="arrowhead"
                  markerWidth="10"
                  markerHeight="7"
                  refX="0"
                  refY="3.5"
                  orient="auto">
                  <polygon points="0 0, 10 3.5, 0 7" className="fill-primary" />
              </marker>
          </defs>
          <AnimatePresence>
          {listState.map((node, fromIndex) => {
            const fromNodeRef = nodeRefs.current[fromIndex];
            if (!fromNodeRef) return null;
            
            const toIndex = node.next;
            const toNodeRef = toIndex !== null ? nodeRefs.current[toIndex] : nodeRefs.current[listState.length]; // Point to NULL if next is null
            if (!toNodeRef) return null;

            const fromRect = fromNodeRef.getBoundingClientRect();
            const toRect = toNodeRef.getBoundingClientRect();
            const svgRect = fromNodeRef.closest('svg')?.parentElement?.getBoundingClientRect();

            if (!svgRect) return null;

            const fromX = fromRect.right - svgRect.left;
            const fromY = fromRect.top - svgRect.top + fromRect.height / 2;
            const toX = toRect.left - svgRect.left;
            const toY = toRect.top - svgRect.top + toRect.height / 2;
            
            const isReversed = fromIndex > (toIndex ?? -1);

            return (
              <motion.path
                  key={`${fromIndex}-${toIndex}`}
                  initial={{ opacity: 0, pathLength: 0 }}
                  animate={{ opacity: 1, pathLength: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  d={`M ${fromX} ${fromY} C ${fromX + (isReversed ? -40 : 40)} ${fromY}, ${toX - (isReversed ? -40 : 40)} ${toY}, ${toX} ${toY}`}
                  strokeWidth="2"
                  className="stroke-primary"
                  markerEnd="url(#arrowhead)"
                  fill="none"
              />
            );
          })}
          </AnimatePresence>
        </svg>

      </div>
    </div>
  );
}