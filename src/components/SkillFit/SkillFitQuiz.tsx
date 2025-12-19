'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, ArrowRight, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { GenerateSkillTestOutput, Question, AnalyzeSkillTestResultsInput, AnalyzeSkillTestResultsOutput, GenerateSkillTestInput } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { analyzeSkillTestResultsAction } from '@/lib/actions';

interface SkillFitTestProps {
  testData: GenerateSkillTestOutput;
  testInputs: GenerateSkillTestInput;
  onTestComplete: (results: AnalyzeSkillTestResultsOutput) => void;
  onLoading: () => void;
  onAnalysisError: () => void;
}

const TOTAL_TIME = 15 * 60; // 15 minutes in seconds

export default function SkillFitQuiz({ testData, testInputs, onTestComplete, onLoading, onAnalysisError }: SkillFitTestProps) {
  const [allQuestions, setAllQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
  const { toast } = useToast();

  useEffect(() => {
    const combined = [
      ...testData.mcqs.map(q => ({ ...q, type: 'mcq' as const })),
      ...testData.logicalReasoning.map(q => ({ ...q, type: 'logicalReasoning' as const })),
      ...testData.programming.map(q => ({ ...q, type: 'programming' as const })),
      ...testData.debugging.map(q => ({ ...q, type: 'debugging' as const })),
    ];
    setAllQuestions(combined.sort(() => Math.random() - 0.5));
  }, [testData]);

  useEffect(() => {
    if (allQuestions.length === 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(timer);
          finishTest();
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [allQuestions]);

  const handleAnswerChange = (questionId: string, answer: string) => {
    setUserAnswers((prev) => ({ ...prev, [questionId]: answer }));
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < allQuestions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      finishTest();
    }
  };

  const finishTest = async () => {
    onLoading();
    
    // Calculate scores locally
    const sectionScores = { mcq: 0, logicalReasoning: 0, programming: 0, debugging: 0 };
    const incorrectAnswers: { question: string; yourAnswer: string; correctAnswer: string }[] = [];
    
    const mcqQuestions = allQuestions.filter(q => q.type === 'mcq');
    const logicalQuestions = allQuestions.filter(q => q.type === 'logicalReasoning');
    const programmingQuestions = allQuestions.filter(q => q.type === 'programming');
    const debuggingQuestions = allQuestions.filter(q => q.type === 'debugging');

    allQuestions.forEach(q => {
        const isCorrect = userAnswers[q.id] === q.answer;
        if(isCorrect) {
            switch(q.type) {
                case 'mcq': sectionScores.mcq++; break;
                case 'logicalReasoning': sectionScores.logicalReasoning++; break;
                case 'programming': sectionScores.programming++; break;
                case 'debugging': sectionScores.debugging++; break;
            }
        } else {
            let yourAnswerText = userAnswers[q.id] || "No Answer";
            let correctAnswerText = q.answer;
             if ((q.type === 'mcq' || q.type === 'logicalReasoning') && q.options) {
                 yourAnswerText = q.options?.[yourAnswerText] ? `${yourAnswerText}: ${q.options[yourAnswerText]}` : yourAnswerText;
                 correctAnswerText = q.options?.[correctAnswerText] ? `${correctAnswerText}: ${q.options[correctAnswerText]}` : correctAnswerText;
             }
            incorrectAnswers.push({ question: q.question, yourAnswer: yourAnswerText, correctAnswer: correctAnswerText });
        }
    });

    const analysisInput: AnalyzeSkillTestResultsInput = {
        sectionScores: {
            mcq: mcqQuestions.length > 0 ? (sectionScores.mcq / mcqQuestions.length) * 100 : 0,
            logical: logicalQuestions.length > 0 ? (sectionScores.logicalReasoning / logicalQuestions.length) * 100 : 0,
            programming: programmingQuestions.length > 0 ? (sectionScores.programming / programmingQuestions.length) * 100 : 0,
            debugging: debuggingQuestions.length > 0 ? (sectionScores.debugging / debuggingQuestions.length) * 100 : 0,
        },
        incorrectAnswers: incorrectAnswers.length > 0 ? incorrectAnswers : undefined,
    };
    
    const { data, error } = await analyzeSkillTestResultsAction(analysisInput);

    if (error || !data) {
        toast({
            title: 'Analysis Failed',
            description: error || 'Could not analyze your test results. Please try again.',
            variant: 'destructive',
        });
        onAnalysisError();
        return;
    }

    onTestComplete(data);
  };

  if (allQuestions.length === 0) {
    return <VidyatejLoading text="Loading test..." />;
  }

  const currentQuestion = allQuestions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / allQuestions.length) * 100;
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  
  const QuestionContent = () => {
    switch (currentQuestion.type) {
      case 'mcq':
      case 'logicalReasoning':
        return (
          <RadioGroup
            value={userAnswers[currentQuestion.id] || ''}
            onValueChange={(value) => handleAnswerChange(currentQuestion.id, value)}
            className="space-y-3"
          >
            {currentQuestion.options && Object.entries(currentQuestion.options).map(([key, value]) => (
              <Label key={key} className="flex items-center space-x-3 border rounded-md p-4 hover:bg-accent has-[:checked]:bg-primary/10 has-[:checked]:border-primary transition-all">
                <RadioGroupItem value={key} id={`${currentQuestion.id}-${key}`} />
                <span className="font-mono text-sm mr-2">{key}.</span>
                <span>{value}</span>
              </Label>
            ))}
          </RadioGroup>
        );
      case 'programming':
      case 'debugging':
        return (
          <div className="space-y-4">
             {currentQuestion.code && (
              <pre className="bg-muted p-4 rounded-md text-sm overflow-x-auto">
                <code>{currentQuestion.code}</code>
              </pre>
            )}
            <Textarea
              placeholder="Your answer here..."
              value={userAnswers[currentQuestion.id] || ''}
              onChange={(e) => handleAnswerChange(currentQuestion.id, e.target.value)}
              rows={8}
              className="font-mono"
            />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <Card className="max-w-4xl mx-auto">
        <CardHeader>
          <div className="flex justify-between items-center mb-4">
            <CardTitle>SkillFit Test</CardTitle>
            <div className={`flex items-center gap-2 font-semibold px-3 py-1 rounded-full text-sm ${timeLeft < 300 ? 'text-destructive-foreground bg-destructive' : 'bg-muted'}`}>
              <Clock size={16} />
              {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </div>
          </div>
          <Progress value={progress} />
          <CardDescription className="text-center pt-2">
            Question {currentQuestionIndex + 1} of {allQuestions.length}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQuestionIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.3 }}
            >
              <div className="prose dark:prose-invert prose-lg max-w-none mb-6">
                <p className="font-semibold text-xl">{currentQuestion.question}</p>
              </div>
              <QuestionContent />
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex justify-between items-center">
            <Button variant="outline" onClick={finishTest}>Finish Test</Button>
            <Button onClick={nextQuestion}>
              {currentQuestionIndex < allQuestions.length - 1 ? 'Next Question' : 'Submit Answers'}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
