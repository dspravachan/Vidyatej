'use client';

import { useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generateSkillGapAnalysisAction } from '@/lib/actions';
import type { SkillGapAnalysis } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Wand2 } from 'lucide-react';

const formSchema = z.object({
  userSkills: z.string().min(10, 'Please list some of your skills.'),
  industryBenchmarks: z.string().min(10, 'Please describe the industry benchmarks.'),
  careerGoals: z.string().min(5, 'Please state your career goal.'),
});

interface SkillGapPanelProps {
  onAnalysisComplete: (analysis: SkillGapAnalysis, goals: string) => void;
}

export default function SkillGapPanel({ onAnalysisComplete }: SkillGapPanelProps) {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      userSkills: "Python - Advanced, React - Intermediate, SQL - Intermediate, Project Management - Beginner",
      industryBenchmarks: "A mid-level Data Scientist in a tech company is expected to have strong Python and SQL skills, experience with machine learning frameworks like Scikit-learn or TensorFlow, and ability to communicate findings to stakeholders.",
      careerGoals: "Become a Senior Data Scientist focusing on Natural Language Processing.",
    },
  });

  const onSubmit = (values: z.infer<typeof formSchema>) => {
    startTransition(async () => {
      try {
        const response = await generateSkillGapAnalysisAction(values);
        if (response.error) {
          throw new Error(response.error);
        }
        toast({
          title: 'Analysis Complete',
          description: "We've analyzed your skill gap.",
        });
        onAnalysisComplete(response.data!, values.careerGoals);
      } catch (error) {
        toast({
          title: 'Analysis Failed',
          description: error instanceof Error ? error.message : 'An unknown error occurred.',
          variant: 'destructive',
        });
      }
    });
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Skill Gap Analysis</CardTitle>
        <CardDescription>
          Tell us about your skills and goals to get an AI-powered analysis of where you stand.
        </CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent className="space-y-4">
            <FormField
              control={form.control}
              name="userSkills"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Skills & Proficiency</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., Python - Advanced, Data Analysis - Intermediate" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="industryBenchmarks"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Target Role / Industry Benchmark</FormLabel>
                  <FormControl>
                    <Textarea placeholder="e.g., Key skills for a Senior Frontend Developer at a FAANG company." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="careerGoals"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Your Career Goal</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., To become a product manager in a B2B SaaS company." {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isPending}>
              {isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
              Analyze My Skills
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  );
}
