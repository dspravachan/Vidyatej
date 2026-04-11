'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Briefcase, Download, RefreshCw, ShieldCheck, Info } from 'lucide-react';
import type { ResumeImprovementSuggestionsOutput } from '@/lib/types';
import VidyatejLogo from '../VidyatejLogo';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';

interface ResumeResultsProps {
  result: ResumeImprovementSuggestionsOutput;
  onReset: () => void;
}

const criteria = [
  { 
    title: "Strategic Impact & Metrics (2.5 pts)", 
    desc: "Focuses on the STAR method and quantifiable proof of success (e.g., percentages, revenue, time saved)." 
  },
  { 
    title: "Technical Stack Alignment (2.0 pts)", 
    desc: "Analyzes if the tech stack is applied deeply in projects rather than just keyword-stuffed." 
  },
  { 
    title: "Information Architecture (1.5 pts)", 
    desc: "Optimizes the layout and hierarchy for the industry-standard 6-second recruiter scan." 
  },
  { 
    title: "Semantic Optimization (1.5 pts)", 
    desc: "Evaluates how effectively modern ATS algorithms will categorize and rank the resume." 
  },
  { 
    title: "Narrative Consistency (1.5 pts)", 
    desc: "Ensures every bullet point builds a cohesive story toward the target career goal." 
  },
  { 
    title: "Precision & Polish (1.0 pts)", 
    desc: "Strict audit for grammatical errors, typos, and inconsistent formatting." 
  }
];

export default function ResumeResults({ result, onReset }: ResumeResultsProps) {
  const router = useRouter();

  const handleFindJobs = () => {
    const params = new URLSearchParams();
    params.set('careerGoal', result.detectedRole || 'Software Engineer');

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
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 no-print gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold font-headline">Vidyatej Analysis Report</h1>
              <p className="text-muted-foreground mt-1 flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-primary" /> High-Precision Professional Audit
              </p>
            </div>
            <Button variant="outline" onClick={onReset} className="shrink-0">
                <RefreshCw className="mr-2 h-4 w-4" /> Analyze Another
            </Button>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Main Analysis Area */}
          <div className="lg:col-span-2 space-y-8">
            <Card id="printable-area" className="printable-card overflow-hidden">
              <CardContent className="p-6 md:p-8">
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

            <div className="text-center space-x-2 md:space-x-4 no-print pb-12">
                <Button size="lg" onClick={handleFindJobs}>
                    <Briefcase className="mr-2 h-4 w-4" /> Find Job Matches
                </Button>
                <Button size="lg" variant="secondary" onClick={handlePrint}>
                    <Download className="mr-2 h-4 w-4" /> Download Report
                </Button>
            </div>
          </div>

          {/* Standards Sidebar */}
          <aside className="lg:col-span-1 space-y-6 no-print">
            <Card className="bg-primary/5 border-primary/20">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2 font-headline">
                  <Info className="h-5 w-5 text-primary" /> Evaluation Standards
                </CardTitle>
                <CardDescription>
                  How Vidyatej calculates your score
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {criteria.map((item, i) => (
                    <AccordionItem key={i} value={`item-${i}`} className="border-primary/10">
                      <AccordionTrigger className="text-xs hover:no-underline py-2 font-medium text-left">
                        {item.title}
                      </AccordionTrigger>
                      <AccordionContent className="text-xs text-muted-foreground leading-relaxed">
                        {item.desc}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
                <div className="mt-6 p-3 bg-card rounded-lg border border-primary/10 text-[10px] text-muted-foreground italic">
                  Note: Vidyatej uses a Principal Recruiter model that prioritizes strategic impact over simple pedigree or university status.
                </div>
              </CardContent>
            </Card>
          </aside>
        </div>
     </div>
    </div>
  );
}
