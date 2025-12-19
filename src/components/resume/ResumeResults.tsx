'use client';

import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowLeft, Briefcase, Download, RefreshCw, Check, X, ThumbsUp, TrendingUp, Lightbulb, FileText, Star, WandSparkles } from 'lucide-react';
import type { ResumeImprovementSuggestionsOutput } from '@/lib/types';
import VidyatejLogo from '../VidyatejLogo';

interface ResumeResultsProps {
  result: ResumeImprovementSuggestionsOutput;
  onReset: () => void;
}

export default function ResumeResults({ result, onReset }: ResumeResultsProps) {
  const router = useRouter();

  const handleFindJobs = () => {
    const params = new URLSearchParams();
    params.set('careerGoal', result.detected_role || 'Software Engineer');

    const resumeSummary = `
      Detected Role: ${result.detected_role}
      Strengths: ${result.whats_good.join(', ')}
      Skills/Areas to Improve: ${result.to_improve.join(', ')}
      Resume Score: ${result.score.toFixed(1)}/10
    `;
    params.set('resumeSummary', resumeSummary);
    
    router.push(`/find-jobs?${params.toString()}`);
  }
  
  const handlePrint = () => {
    window.print();
  };

  const atsFriendly = result.ats_friendly === 'Yes';

  return (
    <div className="container mx-auto px-4 py-12" id="printable-area">
      <div className="print-header hidden">
          <div className="flex items-center gap-4 mb-4">
            <VidyatejLogo className="h-14 w-auto"/>
          </div>
          <h2 className="text-3xl font-bold font-headline">Resume Feedback Report</h2>
          <p className="text-muted-foreground">For: {result.detected_role}</p>
          <hr className="my-4"/>
      </div>
      
      <div className="max-w-5xl mx-auto">
        <div className="flex justify-between items-center mb-8 no-print">
            <h1 className="text-3xl md:text-4xl font-bold font-headline">Your Resume Analysis is Ready!</h1>
            <Button variant="outline" onClick={onReset}>
                <RefreshCw className="mr-2 h-4 w-4" /> Analyze Another
            </Button>
        </div>

        {/* --- Top Level Stats --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 printable-grid">
            <StatCard title="Detected Role" icon={<Briefcase/>} value={result.detected_role} />
            <StatCard title="Resume Score" icon={<Star/>} value={`${result.score.toFixed(1)} / 10`} />
            <StatCard title="Rank Percentile" icon={<TrendingUp/>} value={result.rank_percentile} />
            <StatCard title="Originality" icon={<WandSparkles/>} value={result.originality_score} />
        </div>
        
        {/* --- Main Feedback Grid --- */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <FeedbackCard
            title="What's Good"
            icon={<ThumbsUp />}
            items={result.whats_good}
            variant="success"
          />
          <FeedbackCard
            title="Areas to Improve"
            icon={<TrendingUp />}
            items={result.to_improve}
            variant="warning"
          />
        </div>
        
        {/* --- ATS & Suggestions --- */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <div className="lg:col-span-1">
                <Card className={`h-full flex flex-col printable-card ${atsFriendly ? 'bg-info-subtle border-info' : 'bg-destructive-subtle border-destructive'}`}>
                    <CardHeader>
                        <CardTitle className={`flex items-center gap-2 ${atsFriendly ? 'text-info-foreground' : 'text-destructive-foreground'}`}>
                           {atsFriendly ? <Check/> : <X/>} ATS Compatibility
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow">
                        <p className={`text-center text-lg font-bold ${atsFriendly ? 'text-info-foreground' : 'text-destructive-foreground'}`}>
                           {atsFriendly ? 'Friendly' : 'Not Friendly'}
                        </p>
                         <p className="text-sm text-center text-muted-foreground mt-2">{result.ats_notes}</p>
                    </CardContent>
                </Card>
            </div>
            <div className="lg:col-span-2">
                <FeedbackCard
                    title="Actionable Suggestions"
                    icon={<Lightbulb/>}
                    items={result.actionable_suggestions}
                    variant="default"
                />
            </div>
        </div>

        {/* --- Role Specific & Summary --- */}
         <div className="grid grid-cols-1 gap-6 mb-10">
              <FeedbackCard
                    title={`Role-Specific Tips for a ${result.detected_role}`}
                    icon={<FileText/>}
                    items={result.role_specific_tips}
                    variant="default"
                />
            <Card className="printable-card">
              <CardHeader>
                  <CardTitle>Final Summary</CardTitle>
              </CardHeader>
               <CardContent>
                 <p className="text-base italic text-muted-foreground">"{result.final_summary}"</p>
               </CardContent>
             </Card>
        </div>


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

const StatCard = ({ title, icon, value }: { title: string; icon: React.ReactNode; value: string }) => (
    <Card className="p-4 printable-card">
        <div className="flex items-center gap-4">
            <div className="text-primary bg-primary/10 p-3 rounded-lg">
                {icon}
            </div>
            <div>
                <p className="text-sm font-medium text-muted-foreground">{title}</p>
                <p className="text-lg font-bold">{value}</p>
            </div>
        </div>
    </Card>
);

const FeedbackCard = ({ title, icon, items, variant}: {title: string; icon: React.ReactNode; items: string[], variant: 'success' | 'warning' | 'default'}) => {
    const variantClasses = {
        success: 'bg-success-subtle border-success text-success-foreground',
        warning: 'bg-warning-subtle border-warning text-warning-foreground',
        default: 'bg-card border-border'
    }
    return (
        <Card className={`printable-card ${variantClasses[variant]}`}>
            <CardHeader>
                <CardTitle className="flex items-center gap-3">
                    <div className="p-2 bg-background/50 rounded-full">{icon}</div>
                    {title}
                </CardTitle>
            </CardHeader>
            <CardContent>
                 <ul className="list-disc pl-6 space-y-2 text-sm text-muted-foreground prose prose-sm max-w-none dark:prose-invert">
                    {items.map((item, i) => <li key={i} dangerouslySetInnerHTML={{ __html: item.replace(/\*([^*]+)\*/g, '<strong>$1</strong>') }} />)}
                 </ul>
            </CardContent>
        </Card>
    );
};
