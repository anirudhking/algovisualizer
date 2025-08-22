"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Code, Database, Layers, Wind } from 'lucide-react';
import { Logo } from '@/components/logo';

export default function BlogPage() {
  const techStack = [
    { name: 'Next.js', icon: <Layers className="h-6 w-6" />, description: 'The React framework for production, providing server-side rendering and a rich development experience.' },
    { name: 'React & TypeScript', icon: <Code className="h-6 w-6" />, description: 'For building interactive, type-safe user interfaces.' },
    { name: 'Tailwind CSS', icon: <Wind className="h-6 w-6" />, description: 'A utility-first CSS framework for rapid, custom UI development.' },
    { name: 'Shadcn/UI', icon: <Layers className="h-6 w-6" />, description: 'A collection of beautifully designed, accessible, and reusable components.' },
    { name: 'Framer Motion', icon: <Wind className="h-6 w-6" />, description: 'For creating fluid and complex animations.' },
    { name: 'Genkit', icon: <Database className="h-6 w-6" />, description: 'Firebase\'s open-source framework for building AI-powered features.' },
  ];
  
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 bg-background/80 backdrop-blur-sm z-10">
        <div className="container mx-auto p-4 flex items-center justify-between border-b">
            <div className="flex items-center gap-4">
              <Logo />
              <h1 className="text-2xl font-bold font-headline text-primary">AlgoView</h1>
            </div>
            <Link href="/" passHref>
              <Button variant="outline">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to App
              </Button>
            </Link>
        </div>
      </header>

      <main className="container mx-auto p-4 md:p-8">
        <article className="max-w-4xl mx-auto prose prose-lg dark:prose-invert">
          <header className="mb-12 text-center">
            <h1 className="text-5xl font-extrabold tracking-tight">The Story of AlgoView</h1>
            <p className="mt-4 text-xl text-muted-foreground">An interactive platform for visualizing algorithms.</p>
          </header>

          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4">The Idea</h2>
            <p>
              Understanding how algorithms work is a fundamental step for any aspiring developer or computer scientist. While reading pseudocode and static diagrams can be helpful, nothing beats seeing an algorithm in action. The core idea behind AlgoView was to create a tool that demystifies complex algorithms by bringing them to life through interactive, step-by-step visualizations.
            </p>
            <p>
              We wanted to build an application where users could not only see the visual representation of a data structure as it's being manipulated but also see the corresponding code highlight in real-time. This dual-view approach helps bridge the gap between abstract logic and concrete implementation.
            </p>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-bold mb-4">Core Functionalities</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Interactive Visualizers:</strong> Watch sorting, searching, and list algorithms animate in real-time.</li>
              <li><strong>Code Synchronization:</strong> The currently executing line of code is highlighted, connecting the visual output to the source code.</li>
              <li><strong>Playback Control:</strong> Play, pause, step forward, step backward, and reset the animation to understand the algorithm at your own pace.</li>
              <li><strong>Custom Data Input:</strong> Don't just watch our examples—input your own data to see how the algorithms handle different scenarios.</li>
              <li><strong>Multi-Language Support:</strong> View the algorithm's implementation in different programming languages like JavaScript, C, and C++.</li>
            </ul>
          </section>
          
          <section>
            <h2 className="text-3xl font-bold mb-6 text-center">Built With a Modern Tech Stack</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {techStack.map((tech) => (
                 <Card key={tech.name} className="bg-card/50 hover:bg-card transition-all">
                  <CardHeader className="flex flex-row items-center gap-4 pb-4">
                    <div className="bg-primary/10 text-primary p-3 rounded-full">
                      {tech.icon}
                    </div>
                    <CardTitle className="text-xl">{tech.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{tech.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

        </article>
      </main>
    </div>
  );
}
