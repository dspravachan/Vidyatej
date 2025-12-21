
'use client';

import { useState } from 'react';
import Link from 'next/link';
import SkillFitForm from '@/components/SkillFit/SkillFitForm';
import SkillFitQuiz from '@/components/SkillFit/SkillFitQuiz';
import SkillFitResults from '@/components/SkillFit/SkillFitResults';
import VidyatejLoading from '@/components/VidyatejLoading';
import type { GenerateSkillTestOutput, AnalyzeSkillTestResultsOutput, GenerateSkillTestInput } from '@/lib/types';
import VidyatejLogo from '@/components/VidyatejLogo';
import { Button } from '@/components/ui/button';
import { ArrowLeft } from 'lucide-react';


export default function SkillFitTestPage() {
  const [testInputs, setTestInputs] = useState<GenerateSkillTestInput | null>(null);
  const [testData, setTestData] = useState<GenerateSkillTestOutput | null>(null);
  const [testResults, setTestResults] = useState<AnalyzeSkillTestResultsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [view, setView] = useState<'form' | 'test' | 'results'>('form');

  const handleReset = () => {
    setTestInputs(null);
    setTestData(null);
    setTestResults(null);
    setIsLoading(false);
    setView('form');
  }

  const handleTestStart = (inputs: GenerateSkillTestInput, data: GenerateSkillTestOutput | null) => {
    if (!data || !data.questions || data.questions.length === 0) {
        setIsLoading(false);
        setView('form');
        return;
    }
    setTestInputs(inputs);
    setTestData(data);
    setIsLoading(false);
    setView('test');
  }
  
  const handleTestComplete = (results: AnalyzeSkillTestResultsOutput) => {
    setTestResults(results);
    setIsLoading(false);
    setView('results');
  }

  const renderContent = () => {
    if (isLoading) {
      return (
        <VidyatejLoading 
            text={view === 'form' ? 'Generating your personalized skill test...' : 'Analyzing your results...'}
        />
      );
    }
    
    switch (view) {
      case 'results':
        return testResults && testInputs && <SkillFitResults results={{...testResults, skill: testInputs.skills.join(', ')}} onReset={handleReset} />;
      case 'test':
        return testData && <SkillFitQuiz 
            testData={testData}
            onTestComplete={handleTestComplete} 
            onLoading={() => setIsLoading(true)}
            onAnalysisError={() => {
                setIsLoading(false);
                setView('test');
            }}
        />;
      case 'form':
      default:
        return <SkillFitForm onTestStart={handleTestStart} onLoading={() => setIsLoading(true)} />;
    }
  }

  return (
    <>
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-3 bg-background/80 backdrop-blur-sm border-b">
        <Link href="/" className="flex items-center gap-2">
            <VidyatejLogo className="h-10" />
        </Link>
        <nav>
          <Button variant="outline" asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Return to Home
            </Link>
          </Button>
        </nav>
      </header>
    <main className="container mx-auto px-4 pt-24 pb-12">
        {renderContent()}
    </main>
    </>
  );
}
