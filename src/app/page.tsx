"use client";

import { useState, useEffect, useMemo, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ALGORITHMS } from '@/lib/algorithms';
import type { Algorithm, AlgorithmTopic, Language } from '@/lib/types';
import { CodeDisplay } from '@/components/code-display';
import { ControlPanel } from '@/components/control-panel';
import { AlgoVisualizerContainer } from '@/components/algo-visualizer-container';
import { Logo } from '@/components/logo';

const TOPICS = Array.from(new Set(Object.values(ALGORITHMS).map(a => a.topic)));

export default function Home() {
  const [selectedTopic, setSelectedTopic] = useState<AlgorithmTopic>(TOPICS[0]);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState<string>(Object.values(ALGORITHMS).find(a => a.topic === TOPICS[0])?.name || '');
  const [selectedLanguage, setSelectedLanguage] = useState<Language>("javascript");
  
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  const algorithmData = useMemo(() => {
    return Object.values(ALGORITHMS).find(a => a.name === selectedAlgorithm) as Algorithm | undefined;
  }, [selectedAlgorithm]);

  const algorithmsForTopic = useMemo(() => {
    return Object.values(ALGORITHMS).filter(a => a.topic === selectedTopic);
  }, [selectedTopic]);

  const handleTopicChange = (topic: AlgorithmTopic) => {
    setSelectedTopic(topic);
    const firstAlgoOfTopic = Object.values(ALGORITHMS).find(a => a.topic === topic)?.name || '';
    setSelectedAlgorithm(firstAlgoOfTopic);
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const handleAlgorithmChange = (algoName: string) => {
    setSelectedAlgorithm(algoName);
    setCurrentStep(0);
    setIsPlaying(false);
  }

  const handleLanguageChange = (lang: Language) => {
    setSelectedLanguage(lang);
  }

  const totalSteps = useMemo(() => algorithmData?.steps.length || 0, [algorithmData]);

  const handleNext = useCallback(() => {
    setCurrentStep(prev => Math.min(prev + 1, totalSteps - 1));
  }, [totalSteps]);

  const handlePrev = () => {
    setCurrentStep(prev => Math.max(prev - 1, 0));
  };

  const handleReset = () => {
    setCurrentStep(0);
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
    } else {
      setIsPlaying(true);
      if (currentStep === totalSteps - 1) {
        setCurrentStep(0);
      }
    }
  };

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying && currentStep < totalSteps - 1) {
      timer = setTimeout(() => {
        handleNext();
      }, 1200);
    } else if (isPlaying && currentStep === totalSteps - 1) {
      setIsPlaying(false);
    }
    return () => clearTimeout(timer);
  }, [isPlaying, currentStep, totalSteps, handleNext]);
  
  const stepData = useMemo(() => algorithmData?.steps[currentStep], [algorithmData, currentStep]);

  if (!isClient) {
    return null; // Or a loading spinner
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="container mx-auto p-4 md:p-8">
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Logo />
            <h1 className="text-3xl font-bold font-headline text-primary">AlgoView</h1>
          </div>
        </header>

        <Card className="mb-8 shadow-lg">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Topic</label>
                <Select onValueChange={(value: AlgorithmTopic) => handleTopicChange(value)} value={selectedTopic}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select a topic" />
                  </SelectTrigger>
                  <SelectContent>
                    {TOPICS.map(topic => (
                      <SelectItem key={topic} value={topic}>{topic}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Algorithm</label>
                <Select onValueChange={handleAlgorithmChange} value={selectedAlgorithm}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select an algorithm" />
                  </SelectTrigger>
                  <SelectContent>
                    {algorithmsForTopic.map(algo => (
                      <SelectItem key={algo.name} value={algo.name}>{algo.name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Language</label>
                <Select onValueChange={(value: Language) => handleLanguageChange(value)} value={selectedLanguage}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select a language" />
                  </SelectTrigger>
                  <SelectContent>
                    {algorithmData && Object.keys(algorithmData.code).map(lang => (
                      <SelectItem key={lang} value={lang}>{lang.toUpperCase()}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {algorithmData && stepData ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle>{algorithmData.name}</CardTitle>
                <CardDescription>{algorithmData.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <CodeDisplay
                  code={algorithmData.code[selectedLanguage] || "Code not available for this language."}
                  highlightedLine={stepData.line}
                />
                 <ControlPanel
                  onNext={handleNext}
                  onPrev={handlePrev}
                  onReset={handleReset}
                  onTogglePlay={togglePlay}
                  isPlaying={isPlaying}
                  currentStep={currentStep}
                  totalSteps={totalSteps}
                />
              </CardContent>
            </Card>

            <Card className="shadow-lg">
              <CardHeader>
                <CardTitle>Visualization</CardTitle>
                <CardDescription className="min-h-[40px]">{stepData.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex items-center justify-center min-h-[300px]">
                <AlgoVisualizerContainer
                  algorithm={algorithmData}
                  stepData={stepData}
                />
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground">Please select an algorithm to begin.</p>
          </div>
        )}
      </main>
    </div>
  );
}
