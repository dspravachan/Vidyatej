'use client';

import React from 'react';
import { RefreshCw, Star, CheckCircle, XCircle, BrainCircuit } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import type { AnalyzeSkillTestResultsOutput } from '@/lib/types';

interface SkillFitResultsProps {
  results: AnalyzeSkillTestResultsOutput & { skill?: string };
  onReset: () => void;
}

const getScoreColor = (score: number) => {
  if (score >= 80) return 'text-success';
  if (score >= 50) return 'text-warning';
  return 'text-destructive';
};

export default function SkillFitResults({ results, onReset }: SkillFitResultsProps) {
    const {
        overallScore,
        categoryScores,
        overallFeedback,
        improvementAreas,
        correctAnswers,
        incorrectAnswers,
        skill
    } = results;

  return (
    <div className="container mx-auto px-4 py-12">
      <Card className="max-w-4xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="text-4xl font-bold font-headline">Test Results</CardTitle>
          <CardDescription>Here is your performance analysis for the {skill} test.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          
          <div className="text-center">
            <p className="text-lg text-muted-foreground">Overall Score</p>
            <p className={`text-7xl font-extrabold ${getScoreColor(overallScore)}`}>{overallScore.toFixed(0)}%</p>
            <p className="font-semibold text-lg">({correctAnswers.length} out of {correctAnswers.length + incorrectAnswers.length} correct)</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Star className="text-yellow-400"/>Overall Feedback</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">{overallFeedback}</p>
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><BrainCircuit className="text-primary"/>Areas for Improvement</CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                        {improvementAreas.map((area, i) => <li key={i}>{area}</li>)}
                    </ul>
                </CardContent>
            </Card>
          </div>
          
          <div>
            <h3 className="text-2xl font-bold text-center mb-4 font-headline">Category Breakdown</h3>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {Object.entries(categoryScores).map(([category, score]) => (
                    <Card key={category} className="text-center p-4">
                        <p className="text-sm font-medium text-muted-foreground capitalize">{category.replace(/([A-Z])/g, ' $1')}</p>
                        <p className={`text-3xl font-bold ${getScoreColor(score)}`}>{score.toFixed(0)}%</p>
                    </Card>
                ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-center mb-4 font-headline">Detailed Review</h3>
            <Accordion type="single" collapsible className="w-full">
              {correctAnswers.map((item, index) => (
                  <AccordionItem value={`correct-${index}`} key={`correct-${item.question.id}`}>
                    <AccordionTrigger>
                      <div className="flex items-center gap-4 w-full">
                        <CheckCircle className="text-success" />
                        <span className="text-left flex-1">{item.question.question}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="space-y-3 pl-10">
                        <Badge variant="secondary" className="bg-success-subtle text-success-foreground border-success/30">Correct</Badge>
                        <p className="text-sm p-2 rounded-md bg-muted">Your Answer: {item.userAnswer}</p>
                    </AccordionContent>
                  </AccordionItem>
                ))}
                {incorrectAnswers.map((item, index) => (
                  <AccordionItem value={`incorrect-${index}`} key={`incorrect-${item.question.id}`}>
                    <AccordionTrigger>
                      <div className="flex items-center gap-4 w-full">
                        <XCircle className="text-destructive" />
                        <span className="text-left flex-1">{item.question.question}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="space-y-3 pl-10">
                        <div>
                            <p className="font-semibold text-sm">Your Answer:</p>
                            <p className="text-sm p-2 rounded-md bg-destructive-subtle text-destructive-foreground">
                            {item.userAnswer || 'Not answered'}
                            </p>
                        </div>
                        <div>
                            <p className="font-semibold text-sm">Correct Answer:</p>
                            <p className="text-sm p-2 rounded-md bg-muted">
                                {item.correctAnswer}
                            </p>
                        </div>
                        <div>
                            <p className="font-semibold text-sm">Explanation:</p>
                            <p className="text-sm text-muted-foreground">{item.explanation}</p>
                        </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
            </Accordion>
          </div>

          <div className="text-center">
            <Button onClick={onReset} size="lg">
              <RefreshCw className="mr-2 h-4 w-4" />
              Take Another Test
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
