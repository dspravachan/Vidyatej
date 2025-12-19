'use client';

import React from 'react';
import { Check, X, RefreshCw } from 'lucide-react';
import type { Question } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

interface SkillFitResultsProps {
  questions: Question[];
  userAnswers: Record<string, string>;
  onRetake: () => void;
}

export default function SkillFitResults({ questions, userAnswers, onRetake }: SkillFitResultsProps) {
  const correctAnswers = questions.filter(q => userAnswers[q.id] && userAnswers[q.id].trim().toLowerCase() === q.answer.trim().toLowerCase()).length;
  const score = (correctAnswers / questions.length) * 100;

  const getResultIcon = (question: Question) => {
    const isCorrect = userAnswers[question.id] && userAnswers[question.id].trim().toLowerCase() === question.answer.trim().toLowerCase();
    if (isCorrect) {
      return <Check className="text-success" />;
    }
    if (userAnswers[question.id]) {
      return <X className="text-destructive" />;
    }
    return <span className="text-muted-foreground">-</span>;
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <Card className="max-w-4xl mx-auto">
        <CardHeader className="text-center">
          <CardTitle className="text-4xl font-bold font-headline">Test Results</CardTitle>
          <CardDescription>Here is how you performed on the SkillFit Test.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="text-center">
            <p className="text-lg text-muted-foreground">You scored</p>
            <p className="text-7xl font-extrabold text-primary">{score.toFixed(0)}%</p>
            <p className="font-semibold text-lg">({correctAnswers} out of {questions.length} correct)</p>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-center mb-4 font-headline">Detailed Review</h3>
            <Accordion type="single" collapsible className="w-full">
              {questions.map((question, index) => {
                const isCorrect = userAnswers[question.id] && userAnswers[question.id].trim().toLowerCase() === question.answer.trim().toLowerCase();

                return (
                  <AccordionItem value={`item-${index}`} key={question.id}>
                    <AccordionTrigger>
                      <div className="flex items-center gap-4 w-full">
                        {getResultIcon(question)}
                        <span className="text-left flex-1">{question.question}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="space-y-3 pl-10">
                      <div>
                        <p className="font-semibold text-sm">Your Answer:</p>
                        <p className={`text-sm p-2 rounded-md ${isCorrect ? 'bg-success-subtle text-success-foreground' : 'bg-destructive-subtle text-destructive-foreground'}`}>
                          {userAnswers[question.id] || 'Not answered'}
                        </p>
                      </div>
                      {!isCorrect && (
                         <div>
                            <p className="font-semibold text-sm">Correct Answer:</p>
                            <p className="text-sm p-2 rounded-md bg-muted">
                                {question.answer}
                            </p>
                         </div>
                      )}
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </div>

          <div className="text-center">
            <Button onClick={onRetake} size="lg">
              <RefreshCw className="mr-2 h-4 w-4" />
              Retake Test
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
