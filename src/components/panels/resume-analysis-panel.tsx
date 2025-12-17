'use client';

import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { analyzeResumeAction } from '@/lib/actions';
import type { ResumeAnalysis } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Loader2, Sparkles, Wand2 } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

const formSchema = z.object({
  resume: z.any().refine((file) => file instanceof File, 'Resume file is required.'),
});

interface ResumeAnalysisPanelProps {
  result: ResumeAnalysis | null;
  setResult: (result: ResumeAnalysis | null) => void;
  onAnalysisComplete: () => void;
}

const fileToDataUri = (file: File) => new Promise<string>((resolve, reject) => {
  const reader = new FileReader();
  reader.onload = (event) => {
    if (event.target?.result) {
      resolve(event.target.result as string);
    } else {
      reject(new Error("Failed to read file."));
    }
  };
  reader.onerror = (error) => {
    reject(error);
  };
  reader.readAsDataURL(file);
});

export default function ResumeAnalysisPanel({ result, setResult, onAnalysisComplete }: ResumeAnalysisPanelProps) {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    startTransition(async () => {
      try {
        const dataUri = await fileToDataUri(values.resume);
        const response = await analyzeResumeAction({ resumeDataUri: dataUri });
        if (response.error) {
          throw new Error(response.error);
        }
        setResult(response.data!);
        toast({
          title: 'Analysis Complete',
          description: 'Your resume has been analyzed.',
          variant: 'default',
        });
        onAnalysisComplete();
      } catch (error) {
        toast({
          title: 'Analysis Failed',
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
        <CardTitle>AI Resume Analysis</CardTitle>
        <CardDescription>Upload your resume to get AI-powered feedback and suggestions for improvement.</CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent>
            <FormField
              control={form.control}
              name="resume"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Resume (PDF or DOCX)</FormLabel>
                  <FormControl>
                    <Input
                      type="file"
                      accept=".pdf,.docx"
                      onChange={(e) => field.onChange(e.target.files ? e.target.files[0] : null)}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isPending}>
              {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
              Analyze Resume
            </Button>
          </CardFooter>
        </form>
      </Form>
      {result && (
        <>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Sparkles className="text-primary" /> Feedback Report</CardTitle>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-72 w-full rounded-md border p-4">
               <div
                className="prose prose-sm dark:prose-invert max-w-none"
                dangerouslySetInnerHTML={{ __html: result.feedbackReport.replace(/\n/g, '<br />') }}
              />
            </ScrollArea>
          </CardContent>
        </>
      )}
    </Card>
  );
}
