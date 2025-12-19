'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { GraduationCap, CheckCircle, XCircle, ThumbsUp, TrendingUp, NotebookPen, RefreshCw } from 'lucide-react';
import type { ResumeImprovementSuggestionsOutput } from '@/lib/types';


const ScoreRing = ({ score }: { score: number }) => {
    const percentage = (score / 10) * 100;
    let colorClass = 'text-green-500';
    if (score < 5) {
        colorClass = 'text-red-500';
    } else if (score < 7) {
        colorClass = 'text-yellow-500';
    }

    return (
        <div className="relative h-32 w-32">
            <svg className="h-full w-full" viewBox="0 0 100 100">
                <circle
                    className="stroke-current text-gray-200 dark:text-gray-700"
                    strokeWidth="10"
                    cx="50"
                    cy="50"
                    r="40"
                    fill="transparent"
                ></circle>
                <motion.circle
                    className={`stroke-current ${colorClass}`}
                    strokeWidth="10"
                    strokeLinecap="round"
                    cx="50"
                    cy="50"
                    r="40"
                    fill="transparent"
                    strokeDasharray={2 * Math.PI * 40}
                    strokeDashoffset={2 * Math.PI * 40 * (1 - percentage / 100)}
                    initial={{ strokeDashoffset: 2 * Math.PI * 40 }}
                    animate={{ strokeDashoffset: 2 * Math.PI * 40 * (1 - percentage / 100) }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                ></motion.circle>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
                <span className={`text-3xl font-bold ${colorClass}`}>{score.toFixed(1)}</span>
            </div>
        </div>
    );
};

const FeedbackSection = ({ title, items, icon, variant }: { title: string; items: string[]; icon: React.ReactNode, variant: 'positive' | 'negative' }) => {
  const borderColor = variant === 'positive' ? 'border-green-500/50' : 'border-red-500/50';
  const textColor = variant === 'positive' ? 'text-green-500' : 'text-red-500';

  return (
    <Card className={`bg-card/50 ${borderColor}`}>
        <CardHeader>
            <CardTitle className={`flex items-center gap-2 ${textColor}`}>
                {icon}
                {title}
            </CardTitle>
        </CardHeader>
        <CardContent>
            <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground">
                {items.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </CardContent>
    </Card>
  );
};


interface ResumeResultsProps {
    result: ResumeImprovementSuggestionsOutput;
    onReset: () => void;
}

export default function ResumeResults({ result, onReset }: ResumeResultsProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
        >
            <Card className="overflow-hidden">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><GraduationCap /> Vidyatej Standard Report</CardTitle>
                    <CardDescription>Here is the AI-powered analysis of your resume.</CardDescription>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                        <div className="flex flex-col items-center justify-center">
                            <ScoreRing score={result.score} />
                            <p className="text-sm text-muted-foreground mt-2">Overall Score</p>
                        </div>
                        <div className="flex flex-col items-center justify-center p-4 bg-card rounded-lg">
                            <h3 className="text-2xl font-bold text-primary">{result.rank}</h3>
                            <p className="text-sm text-muted-foreground mt-1">Calculated Rank</p>
                        </div>
                        <div className="flex flex-col items-center justify-center p-4 bg-card rounded-lg">
                            {result.ats_friendly === 'Yes' ? (
                                <CheckCircle className="h-10 w-10 text-green-500 mb-2" />
                            ) : (
                                <XCircle className="h-10 w-10 text-red-500 mb-2" />
                            )}
                            <h3 className="text-lg font-semibold">{result.ats_friendly === 'Yes' ? "ATS Friendly" : "Not ATS Friendly"}</h3>
                            <p className="text-xs text-muted-foreground">Applicant Tracking System</p>
                        </div>
                    </div>
                </CardContent>
                <CardFooter>
                     <p className="text-sm text-muted-foreground italic text-center w-full">"{result.final_summary}"</p>
                </CardFooter>
            </Card>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <FeedbackSection title="What's Good" items={result.whats_good} icon={<ThumbsUp />} variant="positive" />
              <FeedbackSection title="Areas to Improve" items={result.to_improve} icon={<TrendingUp />} variant="negative" />
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><NotebookPen /> Actionable Suggestions</CardTitle>
                    <CardDescription>Follow these steps to improve your score and make your resume stand out.</CardDescription>
                </CardHeader>
                <CardContent>
                    <ul className="list-decimal pl-5 space-y-3 text-muted-foreground">
                        {result.actionable_suggestions.map((item, index) => (
                            <li key={index} className="prose prose-sm dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: item.replace(/\n/g, '<br />') }}/>
                        ))}
                    </ul>
                </CardContent>
            </Card>

            <div className="text-center">
                <Button onClick={onReset} variant="outline">
                    <RefreshCw className="mr-2 h-4 w-4"/>
                    Analyze Another Resume
                </Button>
            </div>
        </motion.div>
    )
}
