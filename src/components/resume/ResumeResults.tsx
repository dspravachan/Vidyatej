'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Briefcase, Download, RefreshCw } from 'lucide-react';
import type { ResumeImprovementSuggestionsOutput } from '@/lib/types';
import VidyatejLogo from '../VidyatejLogo';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface ResumeResultsProps {
  result: ResumeImprovementSuggestionsOutput;
  onReset: () => void;
}

export default function ResumeResults({ result, onReset }: ResumeResultsProps) {
  const router = useRouter();

  const handleFindJobs = () => {
    const params = new URLSearchParams();
    params.set('careerGoal', result.detectedRole || 'Software Engineer');

    // Pass a simplified summary for the job search
    const resumeSummary = `
      Resume Analysis Summary:
      Detected Role: ${result.detectedRole}
      Analysis: Focus on matching jobs for this profile.
    `;
    params.set('resumeSummary', resumeSummary);
    
    router.push(`/find-jobs?${params.toString()}`);
  }
  
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="container mx-auto px-4 py-12" >
      <div className="print-header hidden">
          <div className="flex items-center gap-4 mb-4">
            <VidyatejLogo className="h-14 w-auto"/>
          </div>
          <h2 className="text-3xl font-bold font-headline">Resume Feedback Report</h2>
          <p className="text-muted-foreground">For: {result.detectedRole}</p>
          <hr className="my-4"/>
      </div>
      
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8 no-print">
            <h1 className="text-3xl md:text-4xl font-bold font-headline">Your Resume Analysis is Ready!</h1>
            <Button variant="outline" onClick={onReset}>
                <RefreshCw className="mr-2 h-4 w-4" /> Analyze Another
            </Button>
        </div>
        
        <Card id="printable-area" className="printable-card">
          <CardContent className="p-6">
             <div className="prose prose-slate dark:prose-invert max-w-none 
              prose-h2:font-headline prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-4
              prose-h3:font-headline prose-h3:text-xl prose-h3:mt-6 prose-h3:mb-3
              prose-li:my-1
              prose-p:text-muted-foreground
             ">
              <ReactMarkdown remarkPlugins={[remarkGfm]}>
                {result.analysisMarkdown}
              </ReactMarkdown>
            </div>
          </CardContent>
        </Card>

       <div className="text-center mt-8 space-x-2 md:space-x-4 no-print">
            <Button size="lg" onClick={handleFindJobs}>
                <Briefcase className="mr-2 h-4 w-4" /> Find Job Matches
            </Button>
            <Button size="lg" variant="secondary" onClick={handlePrint}>
                <Download className="mr-2 h-4 w-4" /> Download PDF
            </Button>
        </div>
     </div>
    </div>
  );
}