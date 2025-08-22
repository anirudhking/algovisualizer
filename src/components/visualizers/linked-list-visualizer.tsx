import type { Step } from '@/lib/types';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, CornerDownRight } from 'lucide-react';
import React from 'react';

interface LinkedListVisualizerProps {
  stepData: Step;
}

interface PointerProps {
  name: string;
  targetIndex: number | null | undefined;
  nodePositions: { x: number; width: number }[];
  yOffset: number;
  color: string;
}

const Pointer: React.FC<PointerProps> = ({ name, targetIndex, nodePositions, yOffset, color }) => {
  if (targetIndex === null || targetIndex === undefined) {
    // Render pointer for 'null' target
    if (name === 'prev' || name === 'next') {
       const xPos = name === 'prev' ? -60 : (nodePositions[nodePositions.length - 1]?.x ?? 0) + 180;
       return (
         <motion.div
          layoutId={`pointer-${name}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, x: xPos }}
          exit={{ opacity: 0 }}
          className="absolute text-center"
          style={{ 
            y: 0,
          }}
        >
          <span className="font-mono text-sm px-2 py-1 rounded" style={{ backgroundColor: `${color}33`, color: color }}>{name}</span>
          <div className="flex justify-center"><CornerDownRight size={18} style={{ color: color }}/></div>
          <span className="font-mono text-sm" style={{ color: color }}>NULL</span>
        </motion.div>
      )
    }
    return null;
  }

  if (!nodePositions[targetIndex]) return null;

  const { x, width } = nodePositions[targetIndex];

  return (
    <motion.div
      layoutId={`pointer-${name}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1, x: x + width / 2 - 20, y: yOffset }}
      exit={{ opacity: 0, scale: 0.5 }}
      transition={{ type: 'spring', stiffness: 300, damping: 25 }}
      className="absolute flex flex-col items-center"
      style={{
        width: 40,
      }}
    >
      <span className="font-mono text-sm px-2 py-1 rounded" style={{ backgroundColor: `${color}33`, color }}>{name}</span>
      <div style={{ color: color, transform: yOffset < 0 ? 'rotate(90deg)' : 'rotate(-90deg)' }}><ArrowRight size={18}/></div>
    </motion.div>
  );
};


export function LinkedListVisualizer({ stepData }: LinkedListVisualizerProps) {
  const { listState, highlights, description } = stepData;
  const [nodePositions, setNodePositions] = React.useState<{x: number, width: number}[]>([]);
  const nodeRefs = React.useRef<(HTMLDivElement | null)[]>([]);

  React.useEffect(() => {
    const positions = nodeRefs.current.map(el => {
      if (el) {
        return { x: el.offsetLeft, width: el.offsetWidth };
      }
      return { x: 0, width: 0 };
    });
    setNodePositions(positions);
  }, [listState]);


  if (!listState) {
    return <div>No list data for this step.</div>;
  }

  const getNodePosition = (index: number | null) => {
    if (index === null || index === undefined || !nodePositions[index]) return { x: 0, y: 0 };
    return { x: nodePositions[index].x, y: 0 }
  }

  const getArrowPath = (fromIndex: number, toIndex: number | null) => {
    if (toIndex === null || !nodePositions[fromIndex] || !nodePositions[toIndex]) {
        // Arrow to NULL
        const fromPos = getNodePosition(fromIndex);
        if (!nodePositions[fromIndex]) return "";
        const startX = fromPos.x + nodePositions[fromIndex].width - 10;
        const startY = 40;
        const endX = startX + 60;
        return `M ${startX} ${startY} L ${endX} ${startY}`;
    }

    const fromPos = getNodePosition(fromIndex);
    const toPos = getNodePosition(toIndex);

    // If pointing backwards (reversing)
    if (fromIndex > toIndex) {
        const startX = fromPos.x + 20;
        const startY = 40;
        const endX = toPos.x + nodePositions[toIndex].width - 20;
        const endY = 40;
        const c1x = startX - 40;
        const c1y = startY + 50;
        const c2x = endX + 40;
        const c2y = endY + 50;

        return `M ${startX} ${startY} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${endX} ${endY}`;
    }

    // Default forward pointer
    const startX = fromPos.x + nodePositions[fromIndex].width - 10;
    const startY = 40;
    const endX = toPos.x + 10;
    const endY = 40;

    return `M ${startX} ${startY} L ${endX} ${endY}`;
  }


  return (
    <div className="w-full h-full flex flex-col justify-center items-center">
      <p className="text-center font-bold mb-20 min-h-[40px] px-4 text-lg">
        {description}
      </p>
      <div className="w-full relative flex items-center justify-center p-4 overflow-x-auto min-h-[200px]">
        <AnimatePresence>
          {nodePositions.length > 0 && (
            <>
              <Pointer name="head" targetIndex={highlights.head} nodePositions={nodePositions} yOffset={-80} color="#22c55e" />
              <Pointer name="current" targetIndex={highlights.current} nodePositions={nodePositions} yOffset={-80} color="#f97316" />
              <Pointer name="prev" targetIndex={highlights.prev} nodePositions={nodePositions} yOffset={100} color="#3b82f6" />
              <Pointer name="next" targetIndex={highlights.next} nodePositions={nodePositions} yOffset={100} color="#8b5cf6" />
            </>
          )}
        </AnimatePresence>
        <div className="flex items-center" style={{ position: 'relative', top: '20px' }}>
          <AnimatePresence>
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
                  className="flex items-center z-10"
                >
                  <div className="w-20 h-20 bg-card border-2 border-primary flex flex-col items-center justify-center font-bold text-xl rounded-lg shadow-md">
                     <span>{node.value}</span>
                     <div className="text-xs text-muted-foreground -mt-1">next</div>
                  </div>
                   <div className="w-8 h-20 border-t-2 border-b-2 border-r-2 border-primary rounded-r-lg bg-card/80 flex items-center justify-center">
                       <div className="w-2 h-2 bg-primary rounded-full" />
                   </div>

                </motion.div>
                 <div className="w-12 h-20" />
              </React.Fragment>
            ))}
             <motion.div
                key="null"
                layoutId="node-null"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
                className="text-muted-foreground text-lg font-mono ml-2"
              >
                NULL
              </motion.div>
          </AnimatePresence>
        </div>
         <svg
            width="100%"
            height="100%"
            style={{ position: 'absolute', top: 0, left: 0, pointerEvents: 'none' }}
          >
            <AnimatePresence>
            {listState.map((node, index) => (
                <motion.path
                    key={`arrow-${index}`}
                    layout
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    d={getArrowPath(index, node.next)}
                    stroke="hsl(var(--primary))"
                    strokeWidth="2"
                    fill="none"
                    markerEnd="url(#arrowhead)"
                />
            ))}
            </AnimatePresence>
             <defs>
              <marker
                id="arrowhead"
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
          </svg>
      </div>
    </div>
  );
}
