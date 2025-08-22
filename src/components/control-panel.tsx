import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Play, Pause, StepBack, StepForward, RotateCcw } from 'lucide-react';

interface ControlPanelProps {
  onPrev: () => void;
  onNext: () => void;
  onReset: () => void;
  onTogglePlay: () => void;
  isPlaying: boolean;
  currentStep: number;
  totalSteps: number;
}

export function ControlPanel({
  onPrev,
  onNext,
  onReset,
  onTogglePlay,
  isPlaying,
  currentStep,
  totalSteps,
}: ControlPanelProps) {
  const progressPercentage = totalSteps > 1 ? (currentStep / (totalSteps - 1)) * 100 : 0;

  return (
    <div className="mt-4 p-4 border-t border-border">
      <div className="flex items-center justify-center gap-2 mb-4">
        <Button
          variant="ghost"
          size="icon"
          onClick={onReset}
          aria-label="Reset Algorithm"
        >
          <RotateCcw className="h-5 w-5" />
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={onPrev}
          disabled={currentStep === 0}
          aria-label="Previous Step"
        >
          <StepBack className="h-5 w-5" />
        </Button>
        <Button
          variant="outline"
          size="icon"
          className="bg-primary text-primary-foreground hover:bg-primary/90 w-12 h-12 rounded-full"
          onClick={onTogglePlay}
          aria-label={isPlaying ? "Pause Algorithm" : "Play Algorithm"}
        >
          {isPlaying ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
        </Button>
        <Button
          variant="ghost"
          size="icon"
          onClick={onNext}
          disabled={currentStep === totalSteps - 1}
          aria-label="Next Step"
        >
          <StepForward className="h-5 w-5" />
        </Button>
      </div>
      <div className="flex items-center gap-4">
        <span className="text-sm text-muted-foreground w-16 text-center">{currentStep + 1} / {totalSteps}</span>
        <Progress value={progressPercentage} className="w-full" />
      </div>
    </div>
  );
}
