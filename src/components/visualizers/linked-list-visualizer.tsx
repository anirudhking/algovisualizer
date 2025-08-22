import type { Step } from '@/lib/types';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import React from 'react';

interface LinkedListVisualizerProps {
  stepData: Step;
}

const Pointer = ({ name, targetIndex, nodePositions, yOffset, color }: { name: string; targetIndex: number | null | undefined; nodePositions: { x: number; width: number }[], yOffset: number; color: string; }) => {
  if (targetIndex === null || targetIndex === undefined || !nodePositions[targetIndex]) {
    // Render pointer pointing to NULL or off-screen if target is not valid
    const xPos = name === 'prev' ? -60 : (nodePositions[nodePositions.length -1]?.x ?? 0) + 200;
     if (name === 'prev' && targetIndex === null) {
       // Specifically handle prev pointing to NULL
       return (
         <motion.div
           layoutId={`pointer-${name}`}
           initial={{ opacity: 0 }}
           animate={{ opacity: 1, x: -60 }}
           exit={{ opacity: 0 }}
           className="absolute flex flex-col items-center"
           style={{ y: yOffset }}
         >
           <span className="font-mono text-sm px-2 py-1 rounded" style={{ backgroundColor: `${color}33`, color }}>{name}</span>
           <ArrowDown size={18} style={{ color }} />
           <span className="font-mono text-xs text-muted-foreground">NULL</span>
         </motion.div>
       )
     }
    return null; // Don't render if target is not defined and it's not prev=null
  }

  const { x, width } = nodePositions[targetIndex];
  
  return (
    <motion.div
      layoutId={`pointer-${name}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1, x: x + width / 2 - 20, y: yOffset }}
      exit={{ opacity: 0, scale: 0.5 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      className="absolute flex flex-col items-center z-20"
      style={{ width: 40 }}
    >
      <span className="font-mono text-sm px-2 py-1 rounded" style={{ backgroundColor: `${color}33`, color }}>{name}</span>
      <ArrowDown size={18} style={{ color }} />
    </motion.div>
  );
};

export function LinkedListVisualizer({ stepData }: LinkedListVisualizerProps) {
  const { listState, highlights, description } = stepData;
  const [nodePositions, setNodePositions] = React.useState<{x: number, width: number}[]>([]);
  const containerRef = React.useRef<HTMLDivElement>(null);
  const nodeRefs = React.useRef<(HTMLDivElement | null)[]>([]);

  React.useLayoutEffect(() => {
     if (containerRef.current) {
        const containerX = containerRef.current.getBoundingClientRect().x;
        const positions = nodeRefs.current.map(el => {
            if (el) {
                const rect = el.getBoundingClientRect();
                return { x: rect.x - containerX, width: rect.width };
            }
            return { x: 0, width: 0 };
        });
        setNodePositions(positions);
     }
  }, [listState]);

  if (!listState) {
    return <div>No list data for this step.</div>;
  }

  const getArrowPath = (fromIndex: number, toIndex: number | null, isReversed: boolean) => {
    if (fromIndex >= nodePositions.length || !nodePositions[fromIndex]?.width) {
      return "";
    }
    
    const fromPos = nodePositions[fromIndex];
    
    // Arrow to NULL
    if (toIndex === null) {
      const startX = fromPos.x + fromPos.width - 24; // from right side of node
      const startY = 40;
      const endX = startX + 50;
      return `M ${startX} ${startY} L ${endX} ${startY}`;
    }

    if (toIndex >= nodePositions.length || !nodePositions[toIndex]?.width) return "";

    const toPos = nodePositions[toIndex];

    // Backward arrow (reversed link)
    if (isReversed || fromIndex > toIndex) {
      const startX = fromPos.x + 40; // from left-ish side of node
      const startY = 60;
      const endX = toPos.x + 40;
      const endY = 60;
      const c1x = startX - 30;
      const c1y = startY + 40;
      const c2x = endX - 30;
      const c2y = endY + 40;
      return `M ${startX} ${startY} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${endX} ${endY}`;
    }

    // Forward arrow
    const startX = fromPos.x + fromPos.width - 24; // from right side of node
    const startY = 40;
    const endX = toPos.x + 24; // to left side of node
    return `M ${startX} ${startY} L ${endX} ${startY}`;
  };

  return (
    <div className="w-full h-full flex flex-col justify-center items-center">
      <p className="text-center font-bold mb-24 min-h-[40px] px-4 text-lg">
        {description}
      </p>
      <div className="w-full relative flex items-center justify-center p-4 overflow-x-auto min-h-[200px]" ref={containerRef}>
        <AnimatePresence>
            <Pointer name="head" targetIndex={highlights.head} nodePositions={nodePositions} yOffset={-80} color="#22c55e" />
            <Pointer name="current" targetIndex={highlights.current} nodePositions={nodePositions} yOffset={-80} color="#f97316" />
            <Pointer name="prev" targetIndex={highlights.prev} nodePositions={nodePositions} yOffset={100} color="#3b82f6" />
        </AnimatePresence>
        
        <div className="flex items-center" style={{ marginTop: '20px' }}>
            {listState.map((node, index) => (
              <React.Fragment key={`frag-${node.value}-${index}`}>
                <motion.div
                  key={`node-${node.value}-${index}`}
                  ref={el => {nodeRefs.current[index] = el}}
                  layoutId={`node-${node.value}-${index}`}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="flex items-center z-10 mx-8"
                >
                  <div className={`w-24 h-16 bg-secondary border-2 flex items-center justify-center font-bold text-xl rounded-l-lg shadow-md ${highlights.current === index ? 'border-accent' : 'border-border'}`}>
                     <span>{node.value}</span>
                  </div>
                   <div className={`w-8 h-16 border-t-2 border-b-2 border-r-2 rounded-r-lg bg-secondary/80 flex items-center justify-center ${highlights.current === index ? 'border-accent' : 'border-border'}`}>
                       <div className="w-2 h-2 bg-primary rounded-full" />
                   </div>
                </motion.div>
              </React.Fragment>
            ))}
             <motion.div
                key="null"
                layoutId="node-null"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                className="text-muted-foreground text-lg font-mono ml-8 p-4 border-2 border-dashed rounded-lg"
              >
                NULL
              </motion.div>
        </div>
        
         <svg
            width="100%"
            height="100%"
            style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none', zIndex: 0 }}
          >
            <defs>
              <marker
                id="arrowhead-linkedlist"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto-start-reverse"
              >
                <path d="M 0 0 L 10 5 L 0 10 z" fill="hsl(var(--primary))" />
              </marker>
            </defs>
              {listState.map((node, index) => {
                  const isReversed = highlights.prev !== undefined && index === highlights.current;
                  return (
                    (nodePositions[index] && (node.next === null || (node.next !== null && nodePositions[node.next]))) ? (
                        <motion.path
                            key={`arrow-${index}`}
                            layout
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={{ pathLength: 1, opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.8, ease: "easeInOut" }}
                            d={getArrowPath(index, node.next, isReversed)}
                            stroke="hsl(var(--primary))"
                            strokeWidth="2"
                            fill="none"
                            markerEnd="url(#arrowhead-linkedlist)"
                        />
                    ) : null
                )
            })}
          </svg>
      </div>
    </div>
  );
}
