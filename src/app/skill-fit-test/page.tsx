'use client';

import { useState } from 'react';
import SkillFitForm from '@/components/SkillFit/SkillFitForm';
import SkillFitQuiz from '@/components/SkillFit/SkillFitQuiz';
import SkillFitResults from '@/components/SkillFit/SkillFitResults';
import VidyatejLoading from '@/components/VidyatejLoading';
import type { GenerateSkillTestOutput, AnalyzeSkillTestResultsOutput, GenerateSkillTestInput } from '@/lib/types';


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
    <main className="container mx-auto px-4 pt-12 pb-12">
        {renderContent()}
    </main>
  );
}
