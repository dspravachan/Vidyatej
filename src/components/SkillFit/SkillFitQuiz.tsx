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
import VidyatejLoading from '../VidyatejLoading';


interface SkillFitTestProps {
  testData: GenerateSkillTestOutput;
  onTestComplete: (results: AnalyzeSkillTestResultsOutput) => void;
  onLoading: () => void;
  onAnalysisError: () => void;
}

const TOTAL_TIME = 15 * 60; // 15 minutes in seconds

export default function SkillFitQuiz({ testData, onTestComplete, onLoading, onAnalysisError }: SkillFitTestProps) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);
  const [cooldown, setCooldown] = useState(0);
  const { toast } = useToast();

  useEffect(() => {
    // The questions are now pre-shuffled by the flow
    setQuestions(testData.questions);
  }, [testData]);
  
   useEffect(() => {
    if (cooldown > 0) {
      const timer = setTimeout(() => setCooldown(cooldown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [cooldown]);

  useEffect(() => {
    if (questions.length === 0) return;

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
  }, [questions]);

  const handleAnswerChange = (questionId: string, answer: string) => {
    setUserAnswers((prev) => ({ ...prev, [questionId]: answer }));
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      finishTest();
    }
  };

  const finishTest = async () => {
    onLoading();
    
    // Calculate scores locally
    const scores = { mcq: 0, logic: 0, programming: 0, debug: 0 };
    const counts = { mcq: 0, logic: 0, programming: 0, debug: 0 };
    const incorrectAnswers: { question: string; yourAnswer: string; correctAnswer: string }[] = [];

    questions.forEach(q => {
        (counts as any)[q.type]++;
        const isCorrect = userAnswers[q.id] === q.answer;
        if(isCorrect) {
            (scores as any)[q.type]++;
        } else {
            let yourAnswerText = userAnswers[q.id] || "No Answer";
            let correctAnswerText = q.answer;
             if ((q.type === 'mcq' || q.type === 'logic') && q.options) {
                 yourAnswerText = q.options?.[yourAnswerText] ? `${yourAnswerText}: ${q.options[yourAnswerText]}` : yourAnswerText;
                 correctAnswerText = q.options?.[correctAnswerText] ? `${correctAnswerText}: ${q.options[correctAnswerText]}` : correctAnswerText;
             }
            incorrectAnswers.push({ question: q.question, yourAnswer: yourAnswerText, correctAnswer: correctAnswerText });
        }
    });

    const analysisInput: AnalyzeSkillTestResultsInput = {
        sectionScores: {
            mcq: counts.mcq > 0 ? (scores.mcq / counts.mcq) * 100 : 0,
            logical: counts.logic > 0 ? (scores.logic / counts.logic) * 100 : 0,
            programming: counts.programming > 0 ? (scores.programming / counts.programming) * 100 : 0,
            debugging: counts.debug > 0 ? (scores.debug / counts.debug) * 100 : 0,
        },
        incorrectAnswers: incorrectAnswers.length > 0 ? incorrectAnswers : undefined,
    };
    
    const { data, error } = await analyzeSkillTestResultsAction(analysisInput);

    if (error || !data) {
        let description = "Something went wrong while analyzing your test. Please try again.";
        if (error?.includes("429") || error?.toLowerCase().includes("rate limit") || error?.toLowerCase().includes("too many requests")) {
            description = "You've made too many requests. Please wait a minute before trying again.";
            setCooldown(60);
        } else if (error?.includes("503") || error?.toLowerCase().includes("overloaded")) {
            description = "The AI model is currently overloaded. Please wait a moment and try again.";
        }

        toast({
            title: 'Analysis Failed',
            description,
            variant: 'destructive',
        });
        onAnalysisError();
        return;
    }

    onTestComplete(data);
  };

  if (questions.length === 0) {
    return <VidyatejLoading text="Loading test..." />;
  }

  const currentQuestion = questions[currentQuestionIndex];
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  
  const isButtonDisabled = cooldown > 0;
  const getButtonText = (baseText: string) => {
      if (isButtonDisabled) return `Please wait ${cooldown}s`;
      return baseText;
  }
  
  const QuestionContent = () => {
    switch (currentQuestion.type) {
      case 'mcq':
      case 'logic':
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
      case 'debug':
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
            Question {currentQuestionIndex + 1} of {questions.length}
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
            <Button variant="outline" onClick={finishTest} disabled={isButtonDisabled}>
                {getButtonText('Finish Test')}
            </Button>
            <Button onClick={nextQuestion} disabled={isButtonDisabled}>
              {getButtonText(currentQuestionIndex < questions.length - 1 ? 'Next Question' : 'Submit Answers')}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
