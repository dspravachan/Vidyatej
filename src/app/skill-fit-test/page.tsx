'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ArrowLeft, Loader2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Form, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import PageHeader from '@/components/shared/PageHeader';
import VidyatejLoading from '@/components/VidyatejLoading';
import { useToast } from '@/hooks/use-toast';
import { generateSkillTestAction } from '@/lib/actions';
import { salaryRanges } from '@/lib/form-data';
import type { GenerateSkillTestOutput } from '@/lib/types';
import SkillFitQuiz from '@/components/SkillFit/SkillFitQuiz';

const allSkills = [
  'JavaScript', 'Python', 'Java', 'C++', 'React', 'Node.js', 'SQL',
  'NoSQL', 'Cloud (AWS/GCP/Azure)', 'Data Structures & Algorithms',
  'Machine Learning', 'Communication', 'Problem-Solving'
];

const formSchema = z.object({
  skills: z.array(z.string()).refine(value => value.length >= 2, {
    message: 'Please select at least 2 skills.',
  }),
  salaryExpectation: z.string({
    required_error: 'Please select your salary expectation.',
  }),
});

type FormValues = z.infer<typeof formSchema>;

export default function SkillFitTestPage() {
  const [testData, setTestData] = useState<GenerateSkillTestOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      skills: [],
      salaryExpectation: undefined,
    },
  });

  const onSubmit = async (values: FormValues) => {
    setIsLoading(true);
    setError(null);
    setTestData(null);

    const { data, error: apiError } = await generateSkillTestAction(values);

    if (apiError || !data) {
      toast({
        title: 'Failed to generate test',
        description: apiError || 'An unknown error occurred. Please try again.',
        variant: 'destructive',
      });
      setError('Could not generate the test. Please adjust your selections and try again.');
      setIsLoading(false);
      return;
    }
    
    setTestData(data);
    setIsLoading(false);
  };

  const resetTest = () => {
    setTestData(null);
    setError(null);
    form.reset();
  }

  if (isLoading) {
    return <VidyatejLoading text="Generating your personalized skill test... This may take a moment." />;
  }

  if (testData) {
    return <SkillFitQuiz testData={testData} onRetake={resetTest} />;
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex justify-start mb-4">
        <Button variant="outline" asChild>
          <Link href="/">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Return to Home
          </Link>
        </Button>
      </div>
      <PageHeader
        title="AI SkillFit Test"
        description="Select the skills you want to test and your salary expectations to generate a personalized assessment."
      />

      {error && (
        <div className="my-4 text-center text-destructive-foreground bg-destructive p-3 rounded-md">
            <p>{error}</p>
        </div>
      )}

      <div className="max-w-2xl mx-auto mt-8">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="skills"
              render={() => (
                <FormItem>
                  <div className="mb-4">
                    <FormLabel className="text-lg font-semibold">Skills to Test</FormLabel>
                    <p className="text-sm text-muted-foreground">Choose at least 2 skills.</p>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {allSkills.map((item) => (
                      <FormField
                        key={item}
                        control={form.control}
                        name="skills"
                        render={({ field }) => {
                          return (
                            <FormItem
                              key={item}
                              className="flex flex-row items-start space-x-3 space-y-0"
                            >
                              <FormControl>
                                <Checkbox
                                  checked={field.value?.includes(item)}
                                  onCheckedChange={(checked) => {
                                    return checked
                                      ? field.onChange([...field.value, item])
                                      : field.onChange(
                                          field.value?.filter(
                                            (value) => value !== item
                                          )
                                        )
                                  }}
                                />
                              </FormControl>
                              <FormLabel className="font-normal">
                                {item}
                              </FormLabel>
                            </FormItem>
                          )
                        }}
                      />
                    ))}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="salaryExpectation"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-lg font-semibold">Salary Expectation</FormLabel>
                  <Select onValueChange={field.onChange} defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your target salary range" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {salaryRanges.map(range => (
                        <SelectItem key={range} value={range}>{range}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p className="text-sm text-muted-foreground">This helps us adjust the difficulty of the test.</p>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="text-center">
              <Button type="submit" size="lg">
                Generate My Test
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  );
}
