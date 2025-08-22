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
  if (targetIndex === null || targetIndex === undefined || !nodePositions[targetIndex]) {
    // Render pointer for 'null' target
    if (name === 'prev' && targetIndex === null) {
      return (
         <motion.div
          layoutId={`pointer-${name}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute text-center"
          style={{ 
            y: yOffset,
            x: -60,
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
      <div style={{ color }}>{yOffset < 0 ? '↓' : '↑'}</div>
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

  return (
    <div className="w-full h-full flex flex-col justify-center items-center">
      <p className="text-center font-bold mb-20 min-h-[40px] px-4 text-lg">
        {description}
      </p>
      <div className="w-full relative flex items-center justify-center p-4 overflow-x-auto min-h-[150px]">
        <AnimatePresence>
          {nodePositions.length > 0 && (
            <>
              <Pointer name="head" targetIndex={highlights.head} nodePositions={nodePositions} yOffset={-60} color="#22c55e" />
              <Pointer name="current" targetIndex={highlights.current} nodePositions={nodePositions} yOffset={-60} color="#f97316" />
              <Pointer name="prev" targetIndex={highlights.prev} nodePositions={nodePositions} yOffset={60} color="#3b82f6" />
              <Pointer name="next" targetIndex={highlights.next} nodePositions={nodePositions} yOffset={60} color="#8b5cf6" />
            </>
          )}
        </AnimatePresence>
        <div className="flex items-center">
          <AnimatePresence>
            {listState.map((node, index) => (
              <React.Fragment key={`frag-${node.value}`}>
                <motion.div
                  key={`node-${node.value}`}
                  ref={el => nodeRefs.current[index] = el}
                  layoutId={`node-${node.value}`}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.5 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="flex items-center"
                >
                  <div className="w-20 h-20 bg-card border-2 border-border flex items-center justify-center font-bold text-xl rounded-lg shadow-md">
                    {node.value}
                  </div>
                </motion.div>

                {node.next !== null ? (
                   <motion.div
                    key={`arrow-${node.value}`}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1,  rotate: listState[node.next]?.value < node.value ? 180 : 0}}
                    exit={{ opacity: 0 }}
                    transition={{ delay: 0.3, type: 'spring' }}
                    className="text-muted-foreground mx-3 flex items-center"
                  >
                    <div className="w-8 h-1 bg-border"></div>
                    <ArrowRight size={24} className="-ml-1 text-border" />
                  </motion.div>
                ) : (
                  <motion.div
                    key={`arrow-null-${node.value}`}
                     layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1, rotate: highlights.prev === index ? 180 : 0}}
                     exit={{ opacity: 0 }}
                    transition={{ delay: 0.3, type: 'spring' }}
                    className="text-muted-foreground mx-3 flex items-center"
                   >
                     <div className="w-8 h-1 bg-border"></div>
                    <ArrowRight size={24} className="-ml-1 text-border" />
                   </motion.div>
                )}
              </React.Fragment>
            ))}
             <motion.div
                key="null"
                layout
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.5 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.1 }}
                className="text-muted-foreground text-lg font-mono"
              >
                NULL
              </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
