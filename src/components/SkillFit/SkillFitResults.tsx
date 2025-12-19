'use client';

import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from 'recharts';
import type { AnalyzeSkillTestResultsOutput } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Award, ArrowLeft, Lightbulb, TrendingUp, CheckCircle, Star } from 'lucide-react';
import InfoCard from '../shared/InfoCard';

interface SkillFitResultsProps {
  results: AnalyzeSkillTestResultsOutput & { skill?: string };
  onReset: () => void;
}

export default function SkillFitResults({ results, onReset }: SkillFitResultsProps) {

    const performanceData = [
        { name: 'MCQ', score: results.mcqScore },
        { name: 'Logic', score: results.logicScore },
        { name: 'Code', score: results.codeScore },
        { name: 'Debug', score: results.debugScore },
    ];
    
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-5xl mx-auto">
        <div className="mb-8">
            <Button variant="outline" onClick={onReset} className="mb-4">
                <ArrowLeft className="mr-2 h-4 w-4" /> Take Another Test
            </Button>
            <div className="text-center">
                <Award className="mx-auto h-12 w-12 text-primary" />
                <h1 className="font-headline text-3xl md:text-4xl font-bold tracking-tight mt-4">Test Results for {results.skill || "Your Skills"}</h1>
                <p className="mt-2 text-muted-foreground md:text-lg italic">"{results.overallFeedback}"</p>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <InfoCard title="Overall Score" value={`${results.score.toFixed(0)}%`} icon={Star} description="Your combined score across all sections."/>
            <InfoCard title="Percentile Rank" value={`${results.percentileRank.toFixed(0)}th`} icon={TrendingUp} description="How you rank against other test-takers."/>
        </div>
        
        <Card className="mb-8">
            <CardHeader>
                <CardTitle className="font-headline">Performance Breakdown</CardTitle>
                <CardDescription>Your scores for each section of the test.</CardDescription>
            </CardHeader>
            <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={performanceData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" stroke="hsl(var(--foreground))" />
                        <YAxis stroke="hsl(var(--foreground))" />
                        <Tooltip
                            contentStyle={{
                                background: "hsl(var(--card))",
                                border: "1px solid hsl(var(--border))",
                                color: "hsl(var(--foreground))",
                            }}
                        />
                         <Legend />
                        <Bar dataKey="score" name="Score (%)" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <Card className="border-green-500 bg-green-500/10">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-green-800 dark:text-success">
                        <CheckCircle /> Strengths
                    </CardTitle>
                </CardHeader>
                <CardContent><p className="text-green-900 dark:text-success-foreground">{results.strengths}</p></CardContent>
            </Card>
            <Card className="border-yellow-500 bg-yellow-500/10">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-yellow-800 dark:text-warning">
                        <TrendingUp/> Areas to Improve
                    </CardTitle>
                </CardHeader>
                <CardContent><p className="text-yellow-900 dark:text-warning-foreground">{results.areasToImprove}</p></CardContent>
            </Card>
        </div>

        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                   <Lightbulb /> Improvement Suggestions
                </CardTitle>
            </CardHeader>
            <CardContent>
                <p className="prose prose-sm text-muted-foreground dark:prose-invert">{results.improvementSuggestions}</p>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
