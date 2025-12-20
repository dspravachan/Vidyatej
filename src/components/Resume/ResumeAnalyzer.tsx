'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { resumeImprovementSuggestionsAction } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Loader2, UploadCloud } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import ResumeResults from '@/components/resume/ResumeResults';
import type { ResumeImprovementSuggestionsOutput } from '@/lib/types';
import VidyatejLoading from '../VidyatejLoading';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_FILE_TYPES = [
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];

const formSchema = z.object({
  resumeFile: z
    .any()
    // Must be a file
    .refine((files) => files?.[0], 'Please select a file.')
    // File size validation
    .refine((files) => files?.[0]?.size <= MAX_FILE_SIZE, `Max file size is 5MB.`)
    // File type validation
    .refine(
      (files) => ACCEPTED_FILE_TYPES.includes(files?.[0]?.type),
      'Only .pdf, .docx, .jpg, .png, and .webp formats are supported.'
    ),
});


export default function ResumeAnalyzer() {
  const [analysisResult, setAnalysisResult] = useState<ResumeImprovementSuggestionsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [fileName, setFileName] = useState('');
  const [cooldown, setCooldown] = useState(0);
  const { toast } = useToast();

  useEffect(() => {
    if (cooldown > 0) {
      const timer = setTimeout(() => setCooldown(cooldown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [cooldown]);


  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setAnalysisResult(null);

    const file = values.resumeFile[0];

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const fileDataUri = reader.result as string;
      
      const { data, error } = await resumeImprovementSuggestionsAction({ fileDataUri });

      setIsLoading(false);

      if (error || !data) {
        let description = "Something went wrong while analyzing your resume. Please try again.";
        if (error?.includes("429")) {
          description = "You've made too many requests. Please wait a minute before trying again.";
          setCooldown(60); // Start 60-second cooldown
        } else if (error?.includes("503")) {
          description = "The AI model is currently overloaded. Please wait a moment and try again.";
        }
        toast({
          title: 'Analysis Failed',
          description,
          variant: 'destructive',
        });
        return;
      }
      setAnalysisResult(data);
    };
    reader.onerror = () => {
        setIsLoading(false);
        toast({
            title: "File Read Error",
            description: "Could not read the selected file. Please try again.",
            variant: "destructive",
        })
    }
  }

  if (isLoading) {
    return <VidyatejLoading text="Analyzing your resume... This may take a moment." />
  }
  
  if (analysisResult) {
    return <ResumeResults result={analysisResult} onReset={() => {
      setAnalysisResult(null);
      setFileName('');
      form.reset();
    }} />;
  }

  const isButtonDisabled = isLoading || !form.formState.isValid || cooldown > 0;

  const getButtonText = () => {
    if (isLoading) return <> <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing... </>;
    if (cooldown > 0) return `Please wait ${cooldown}s`;
    return 'Analyze My Resume';
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="resumeFile"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="sr-only">Resume File</FormLabel>
              <FormControl>
                <div className="relative">
                  <Input
                    type="file"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    accept={ACCEPTED_FILE_TYPES.join(',')}
                    {...form.register("resumeFile")}
                    onChange={(e) => {
                        field.onChange(e.target.files);
                        if (e.target.files && e.target.files[0]) {
                            setFileName(e.target.files[0].name);
                        }
                    }}
                    disabled={isButtonDisabled}
                  />
                  <div className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-card hover:bg-muted/50 transition-colors">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <UploadCloud className="w-10 h-10 mb-3 text-muted-foreground" />
                        {fileName ? (
                            <p className="font-semibold text-primary">{fileName}</p>
                        ) : (
                            <>
                                <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                                <p className="text-xs text-muted-foreground">PDF, DOCX, PNG, JPG, or WEBP (MAX. 5MB)</p>
                            </>
                        )}
                    </div>
                  </div>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="text-center">
          <Button type="submit" size="lg" disabled={isButtonDisabled}>
            {getButtonText()}
          </Button>
        </div>
      </form>
    </Form>
  );
}
