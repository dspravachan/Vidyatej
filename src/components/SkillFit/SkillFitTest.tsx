"use client";

import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Editor from "@monaco-editor/react";
import { Timer, Check, ArrowRight, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { analyzeSkillTestResultsAction } from "@/lib/actions";
import type { GenerateSkillTestOutput, AnalyzeSkillTestResultsOutput, Question, GenerateSkillTestInput, AnalyzeSkillTestResultsInput } from "@/lib/types";

interface SkillFitTestProps {
  testData: GenerateSkillTestOutput;
  testInputs: GenerateSkillTestInput,
  onTestComplete: (results: AnalyzeSkillTestResultsOutput) => void;
  onLoading: () => void;
  onAnalysisError: () => void;
}

const TEST_DURATION = 15 * 60; // 15 minutes in seconds

export default function SkillFitTest({ testData, testInputs, onTestComplete, onLoading, onAnalysisError }: SkillFitTestProps) {
  const allQuestions: Question[] = useMemo(() => {
    if (!testData) return [];
    const combined = [
      ...(testData.mcqs || []).map(q => ({...q, type: 'mcq' as const})),
      ...(testData.logicalReasoning || []).map(q => ({...q, type: 'logicalReasoning' as const})),
      ...(testData.programming || []).map(q => ({...q, type: 'programming' as const})),
      ...(testData.debugging || []).map(q => ({...q, type: 'debugging' as const})),
    ];
    // Shuffle questions
    for (let i = combined.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [combined[i], combined[j]] = [combined[j], combined[i]];
    }
    return combined;
  }, [testData]);

  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [timeLeft, setTimeLeft] = useState(TEST_DURATION);
  const { toast } = useToast();

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  const handleAnswerChange = (questionId: string, answer: string) => {
    setAnswers(prev => ({ ...prev, [questionId]: answer }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < allQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    }
  };

  const handleSubmit = async () => {
    onLoading();

    const sectionScores = { mcq: 0, logicalReasoning: 0, programming: 0, debugging: 0 };
    const incorrectAnswers: { question: string; yourAnswer: string; correctAnswer: string }[] = [];

    for (const q of allQuestions) {
        const isCorrect = answers[q.id] === q.answer;

        if (q.type === 'mcq') {
            if (isCorrect) sectionScores.mcq++;
        } else if (q.type === 'logicalReasoning') {
            if (isCorrect) sectionScores.logicalReasoning++;
        } else if (q.type === 'programming') {
            if (isCorrect) sectionScores.programming++;
        } else if (q.type === 'debugging') {
            if (isCorrect) sectionScores.debugging++;
        }

        if(!isCorrect) {
             let yourAnswerText = answers[q.id] || "No answer";
             let correctAnswerText = q.answer;

             if ((q.type === 'mcq' || q.type === 'logicalReasoning') && q.options) {
                 yourAnswerText = q.options?.[yourAnswerText] ? `${yourAnswerText}: ${q.options[yourAnswerText]}` : yourAnswerText;
                 correctAnswerText = q.options?.[correctAnswerText] ? `${correctAnswerText}: ${q.options[correctAnswerText]}` : correctAnswerText;
             } else if (q.type === 'programming' || q.type === 'debugging') {
                yourAnswerText = "[See code in test context]";
             }

             incorrectAnswers.push({
                question: q.question,
                yourAnswer: yourAnswerText,
                correctAnswer: correctAnswerText,
            });
        }
    }

    const finalScores: AnalyzeSkillTestResultsInput = {
        sectionScores: {
            mcq: testData.mcqs?.length ? (sectionScores.mcq / testData.mcqs.length) * 100 : 0,
            logical: testData.logicalReasoning?.length ? (sectionScores.logicalReasoning / testData.logicalReasoning.length) * 100 : 0,
            programming: testData.programming?.length ? (sectionScores.programming / testData.programming.length) * 100 : 0,
            debugging: testData.debugging?.length ? (sectionScores.debugging / testData.debugging.length) * 100 : 0,
        },
        incorrectAnswers: incorrectAnswers.length > 0 ? incorrectAnswers : undefined,
    };

    try {
        const { data, error } = await analyzeSkillTestResultsAction(finalScores);
        
         if (error || !data) {
             throw new Error(error || "AI analysis returned an empty or invalid result.");
         }
        onTestComplete(data);

     } catch (e: any) {
         console.error("Error analyzing results", e);
         toast({ title: "Failed to analyze results", description: e.message || "There was an error analyzing your test results. Please try again.", variant: "destructive" });
         onAnalysisError();
     }
  };

  if (!testData || allQuestions.length === 0) {
    return (
      <div className="flex items-center justify-center h-96">
          <p>Loading test questions...</p>
      </div>
    );
  }

  const currentQuestion = allQuestions[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === allQuestions.length - 1;

  const renderAnswerArea = () => {
    switch(currentQuestion.type) {
        case 'mcq':
        case 'logicalReasoning':
             return (
                 <RadioGroup
                    value={answers[currentQuestion.id]}
                    onValueChange={(val) => handleAnswerChange(currentQuestion.id, val)}
                    className="space-y-4"
                 >
                    {currentQuestion.options && Object.entries(currentQuestion.options).map(([key, value]) => (
                        <Label key={key} className="flex items-center gap-3 border rounded-lg p-4 bg-background hover:bg-accent cursor-pointer has-[:checked]:bg-primary/20 has-[:checked]:border-primary transition-colors">
                            <RadioGroupItem value={key} id={`${currentQuestion.id}-${key}`} />
                            <span className="font-mono text-sm mr-2">{key}.</span>
                            <span className="flex-1">{value}</span>
                        </Label>
                    ))}
                </RadioGroup>
             );
        case 'programming':
        case 'debugging':
            return (
                <div className="h-full w-full flex flex-col">
                    <div className="flex-grow border rounded-lg overflow-hidden">
                        <Editor
                          height="100%"
                          language={(currentQuestion as any).language || 'javascript'}
                          theme="vs-dark"
                          value={answers[currentQuestion.id] || (currentQuestion as any).code || ""}
                          onChange={(val) => handleAnswerChange(currentQuestion.id, val || "")}
                        />
                    </div>
                </div>
            );
        default:
            return <p>This question type is not supported.</p>
    }
  }

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col p-4">
        <header className="flex items-center justify-between mb-4 flex-shrink-0">
            <h1 className="font-headline text-2xl">SkillFit Assessment</h1>
            <div className="flex items-center gap-4">
                <div className="p-2 flex items-center gap-2 border rounded-lg">
                    <Timer className="h-5 w-5 text-primary" />
                    <span className="font-mono font-semibold">{formatTime(timeLeft)}</span>
                </div>
                {isLastQuestion ? (
                    <Button onClick={handleSubmit} className="bg-green-600 hover:bg-green-700">
                        <Check className="mr-2 h-4 w-4" /> Submit Test
                    </Button>
                ) : (
                    <Button onClick={handleNext}>
                        Next Question <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                )}
            </div>
        </header>

        <div className="test-grid-layout flex-grow gap-4">
            <aside className="sidebar-questions flex flex-col border rounded-lg p-2 bg-card">
                <h2 className="font-semibold text-lg p-2 flex-shrink-0">Questions</h2>
                <div className="overflow-y-auto flex-grow p-1">
                    <div className="grid grid-cols-4 gap-2">
                    {allQuestions.map((q, index) => (
                        <Button
                        key={q.id}
                        variant={currentQuestionIndex === index ? "default" : (answers[q.id] ? "secondary" : "outline")}
                        size="icon"
                        onClick={() => setCurrentQuestionIndex(index)}
                        >
                        {index + 1}
                        </Button>
                    ))}
                    </div>
                </div>
            </aside>

             <main className="problem-area flex flex-col border rounded-lg p-6 overflow-y-auto bg-card">
                 <AnimatePresence mode="wait">
                    <motion.div
                        key={currentQuestionIndex}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ duration: 0.3 }}
                    >
                        <h3 className="font-headline text-xl mb-4">Question {currentQuestionIndex + 1}</h3>
                        <div className="prose prose-invert max-w-none">
                            <p className="whitespace-pre-wrap">{currentQuestion.question}</p>
                            {(currentQuestion.type === 'programming' || currentQuestion.type === 'debugging') && 'code' in currentQuestion && currentQuestion.code && (
                                <div className="my-4 p-4 bg-muted/50 rounded-md">
                                    <pre><code className="font-code text-sm">{currentQuestion.code}</code></pre>
                                </div>
                            )}
                        </div>
                    </motion.div>
                 </AnimatePresence>
            </main>

             <section className="answer-area flex flex-col border rounded-lg p-4 overflow-y-auto bg-card">
                 <AnimatePresence mode="wait">
                    <motion.div
                        key={currentQuestionIndex}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className="h-full flex flex-col"
                    >
                      <div className="flex-grow">
                        {renderAnswerArea()}
                      </div>
                      <div className="flex justify-between gap-2 mt-4 flex-shrink-0">
                          {currentQuestionIndex > 0 && (
                              <Button variant="outline" onClick={() => setCurrentQuestionIndex(i => i - 1)}>
                                  <ArrowLeft className="mr-2 h-4 w-4" /> Previous
                              </Button>
                          )}
                          <div className="flex-grow"></div>
                          {!isLastQuestion ? (
                              <Button onClick={handleNext}>
                                  Next <ArrowRight className="ml-2 h-4 w-4" />
                              </Button>
                          ): (
                              <Button onClick={handleSubmit} className="bg-green-600 hover:bg-green-700">
                                  <Check className="mr-2 h-4 w-4" /> Submit
                              </Button>
                          )}
                      </div>
                    </motion.div>
                </AnimatePresence>
            </section>
        </div>
    </div>
  );
}
