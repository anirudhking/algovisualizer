"use client";

import { useState, useEffect, useMemo, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { getAlgorithmData } from '@/lib/algorithms';
import type { Algorithm, AlgorithmTopic, Language, Step } from '@/lib/types';
import { CodeDisplay } from '@/components/code-display';
import { ControlPanel } from '@/components/control-panel';
import { AlgoVisualizerContainer } from '@/components/algo-visualizer-container';
import { Logo } from '@/components/logo';
import Link from 'next/link';
import { BookOpen } from 'lucide-react';

const ALGORITHM_NAMES = [
  'Bubble Sort',
  'Insertion Sort',
  'Selection Sort',
  'Merge Sort',
  'Quick Sort',
  'Linear Search',
  'Binary Search',
  'Reverse Linked List'
];
const TOPICS: (AlgorithmTopic | string)[] = ['Sorting', 'Searching', 'Linked Lists (Broken)'];


export default function Home() {
  const { toast } = useToast();
  const [selectedTopic, setSelectedTopic] = useState<AlgorithmTopic | string>(TOPICS[0]);
  
  const algorithmsForTopic = useMemo(() => {
    // Handle the (Broken) case
    const topicToFilter = selectedTopic.replace(' (Broken)', '') as AlgorithmTopic;
    return ALGORITHM_NAMES.filter(name => getAlgorithmData(name)?.topic === topicToFilter);
  }, [selectedTopic]);

  const [selectedAlgorithm, setSelectedAlgorithm] = useState<string>(algorithmsForTopic[0] || '');
  const [selectedLanguage, setSelectedLanguage] = useState<Language>("javascript");
  
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isClient, setIsClient] = useState(false);
  const [customInput, setCustomInput] = useState('8, 3, 5, 1, 9, 4, 6, 2, 7');
  
  const [algorithmData, setAlgorithmData] = useState<Algorithm | undefined>(() => getAlgorithmData(selectedAlgorithm, [8, 3, 5, 1, 9, 4, 6, 2, 7]));

  useEffect(() => {
    setIsClient(true);
  }, []);

  const handleApplyCustomInput = useCallback(() => {
    if (selectedTopic === 'Linked Lists (Broken)') return;
    const parsedArray = customInput
      .split(',')
      .map(s => parseInt(s.trim(), 10))
      .filter(n => !isNaN(n));

    if (parsedArray.length < 2) {
      toast({
        title: "Invalid Input",
        description: "Please enter at least two comma-separated numbers.",
        variant: "destructive",
      });
      return;
    }
    
    // For sorting, binary search requires a sorted array
    if (selectedAlgorithm === 'Binary Search') {
      parsedArray.sort((a, b) => a - b);
      setCustomInput(parsedArray.join(', '));
       toast({
        title: "Input Sorted",
        description: "Binary Search requires a sorted array. Your input has been sorted.",
      });
    }


    const newAlgoData = getAlgorithmData(selectedAlgorithm, parsedArray);
    setAlgorithmData(newAlgoData);
    setCurrentStep(0);
    setIsPlaying(false);
  }, [customInput, selectedAlgorithm, toast, selectedTopic]);

  useEffect(() => {
    // Re-apply custom input when algorithm changes, if it's a sorting/searching one
    if (algorithmData?.topic === 'Sorting' || algorithmData?.topic === 'Searching') {
      handleApplyCustomInput();
    }
     // When topic changes, reset custom input to default for that algorithm type
    const newAlgoData = getAlgorithmData(selectedAlgorithm);
    if (newAlgoData) {
      if (newAlgoData.topic === 'Sorting' || newAlgoData.topic === 'Searching') {
        const defaultInput = (newAlgoData.steps[0].arrayState || []).join(', ');
        setCustomInput(defaultInput);
      }
      setAlgorithmData(newAlgoData);
    }
    setCurrentStep(0);
    setIsPlaying(false);

  }, [selectedAlgorithm, handleApplyCustomInput]);

  const handleTopicChange = (topic: AlgorithmTopic | string) => {
    setSelectedTopic(topic);
    const topicToFilter = topic.replace(' (Broken)', '') as AlgorithmTopic;
    const firstAlgoOfTopic = ALGORITHM_NAMES.find(name => getAlgorithmData(name)?.topic === topicToFilter) || '';
    setSelectedAlgorithm(firstAlgoOfTopic);
  };

  const handleAlgorithmChange = (algoName: string) => {
    setSelectedAlgorithm(algoName);
    const newAlgoData = getAlgorithmData(algoName);
    setAlgorithmData(newAlgoData);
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
          <Link href="/blog" passHref>
             <Button variant="outline">
                <BookOpen className="mr-2 h-4 w-4" />
                About this App
            </Button>
          </Link>
        </header>

        <Card className="mb-8 shadow-lg">
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Topic</label>
                <Select onValueChange={(value: AlgorithmTopic | string) => handleTopicChange(value)} value={selectedTopic}>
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
                <Select onValueChange={handleAlgorithmChange} value={selectedAlgorithm} disabled={selectedTopic === 'Linked Lists (Broken)'}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select an algorithm" />
                  </SelectTrigger>
                  <SelectContent>
                    {algorithmsForTopic.map(name => (
                      <SelectItem key={name} value={name}>{name}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Language</label>
                <Select onValueChange={(value: Language) => handleLanguageChange(value)} value={selectedLanguage} disabled={selectedTopic === 'Linked Lists (Broken)'}>
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select a language" />
                  </SelectTrigger>
                  <SelectContent>
                    {algorithmData && Object.keys(algorithmData.code).map(lang => (
                      <SelectItem key={lang} value={lang}>{lang.charAt(0).toUpperCase() + lang.slice(1)}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
            {algorithmData?.topic !== 'Linked Lists' && (
              <div className="mt-4">
                 <label className="text-sm font-medium mb-2 block">Custom Input (comma-separated numbers)</label>
                 <div className="flex gap-2">
                    <Input 
                      value={customInput}
                      onChange={(e) => setCustomInput(e.target.value)}
                      placeholder="e.g., 5, 2, 8, 1, 9"
                      disabled={selectedTopic === 'Linked Lists (Broken)'}
                    />
                    <Button onClick={handleApplyCustomInput} disabled={selectedTopic === 'Linked Lists (Broken)'}>Apply</Button>
                 </div>
              </div>
            )}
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
              </CardHeader>
              <CardContent className="flex items-center justify-center min-h-[300px]">
                <AlgoVisualizerContainer
                  key={selectedAlgorithm + customInput} // Re-mount component on change
                  algorithm={algorithmData}
                  stepData={stepData}
                />
              </CardContent>
            </Card>
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-muted-foreground">{selectedTopic === 'Linked Lists (Broken)' ? 'This visualization is currently unavailable.' : 'Please select an algorithm to begin.'}</p>
          </div>
        )}
      </main>
    </div>
  );
}
