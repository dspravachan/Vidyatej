'use client';

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generateSkillTestAction } from '@/lib/actions';
import type { SkillTest } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Loader2, Sparkles, Wand2 } from 'lucide-react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const formSchema = z.object({
  userSkills: z.string().min(3, 'Please specify at least one skill.'),
  testType: z.string().min(1, 'Please select a test type.'),
  difficulty: z.string().min(1, 'Please select a difficulty level.'),
});

interface SkillTestPanelProps {
  result: SkillTest | null;
  setResult: (result: SkillTest | null) => void;
  onAnalysisComplete: () => void;
}

export default function SkillTestPanel({ result, setResult, onAnalysisComplete }: SkillTestPanelProps) {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userSkills: 'React, TypeScript, Node.js',
      testType: 'coding',
      difficulty: 'intermediate',
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    startTransition(async () => {
      try {
        const response = await generateSkillTestAction(values);
        if (response.error) {
          throw new Error(response.error);
        }
        setResult(response.data!);
        toast({
          title: 'Test Generated!',
          description: 'Your skill test is ready.',
        });
        onAnalysisComplete();
      } catch (error) {
        toast({
          title: 'Generation Failed',
          description: error instanceof Error ? error.message : 'An unknown error occurred.',
          variant: 'destructive',
        });
        setResult(null);
      }
    });
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>AI Skill Test Generator</CardTitle>
        <CardDescription>Generate a practical test to assess your skills and get a detailed analysis.</CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="userSkills"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Skills to Test</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Python, SQL, Data Visualization" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="testType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Test Type</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a test type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="coding">Coding</SelectItem>
                        <SelectItem value="data-analysis">Data Analysis</SelectItem>
                        <SelectItem value="project-management">Project Management</SelectItem>
                        <SelectItem value="multiple-choice">Multiple Choice</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="difficulty"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Difficulty</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a difficulty" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="beginner">Beginner</SelectItem>
                        <SelectItem value="intermediate">Intermediate</SelectItem>
                        <SelectItem value="advanced">Advanced</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isPending}>
              {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
              Generate Test
            </Button>
          </CardFooter>
        </form>
      </Form>
      {result && (
        <>
        <CardHeader>
            <CardTitle className="flex items-center gap-2"><Sparkles className="text-primary"/> Your Generated Test & Analysis</CardTitle>
        </CardHeader>
        <CardContent>
            <Accordion type="multiple" defaultValue={['questions']} className="w-full">
                <AccordionItem value="questions">
                    <AccordionTrigger className="text-lg font-semibold">Test Questions</AccordionTrigger>
                    <AccordionContent className="p-4 bg-muted/50 rounded-md">
                        <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap">{result.testQuestions}</div>
                    </AccordionContent>
                </AccordionItem>
                 <AccordionItem value="analysis">
                    <AccordionTrigger className="text-lg font-semibold">AI Analysis & Suggestions</AccordionTrigger>
                    <AccordionContent className="p-4 bg-muted/50 rounded-md">
                        <h3 className="font-bold mb-2">Analysis Report</h3>
                        <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap mb-4">{result.analysisReport}</div>
                         <h3 className="font-bold mb-2">Suggestions for Improvement</h3>
                        <div className="prose prose-sm dark:prose-invert max-w-none whitespace-pre-wrap">{result.suggestions}</div>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>
        </CardContent>
        </>
      )}
    </Card>
  );
}
