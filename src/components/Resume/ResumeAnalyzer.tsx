
'use client';

import { useState, useEffect, useRef, type FormEvent } from 'react';
import { resumeImprovementSuggestionsAction } from '@/lib/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2, UploadCloud } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import ResumeResults from '@/components/resume/ResumeResults';
import type { ResumeImprovementSuggestionsOutput } from '@/lib/types';
import VidyatejLoading from '../VidyatejLoading';
import { Card, CardContent } from '../ui/card';
import { Label } from '../ui/label';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_FILE_TYPES = [
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
];


export default function ResumeAnalyzer() {
  const [analysisResult, setAnalysisResult] = useState<ResumeImprovementSuggestionsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);
  const { toast } = useToast();
  const isSubmitting = useRef(false);

  useEffect(() => {
    if (cooldown > 0) {
      const timer = setTimeout(() => setCooldown(cooldown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [cooldown]);
  
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      setSelectedFile(null);
      setError(null);
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError('File is too large. Max size is 5MB.');
      setSelectedFile(null);
      return;
    }
    
    if (!ACCEPTED_FILE_TYPES.includes(file.type)) {
      setError('Invalid file type. Only PDF, DOCX, JPG, PNG, and WEBP are supported.');
      setSelectedFile(null);
      return;
    }

    setError(null);
    setSelectedFile(file);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedFile || isSubmitting.current || cooldown > 0) {
        return;
    }

    setIsLoading(true);
    setAnalysisResult(null);
    isSubmitting.current = true;

    const reader = new FileReader();
    reader.readAsDataURL(selectedFile);
    reader.onload = async () => {
      const fileDataUri = reader.result as string;
      
      const { data, error } = await resumeImprovementSuggestionsAction({ fileDataUri });

      setIsLoading(false);
      isSubmitting.current = false;

      if (error || !data) {
        let title = "Analysis Failed";
        let description = error || "Something went wrong while analyzing your resume. Please try again.";
        
        if (error?.includes("429") || error?.toLowerCase().includes("rate limit") || error?.toLowerCase().includes("too many requests")) {
          description = "You've made too many requests. Please wait a minute before trying again.";
          setCooldown(60); 
        } else if (error?.includes("503") || error?.toLowerCase().includes("overloaded") || error?.toLowerCase().includes("high demand")) {
          title = "Model Busy";
          description = "The AI model is currently under high demand. Please wait a moment and try again.";
          setCooldown(15);
        }
        
        toast({
          title,
          description,
          variant: 'destructive',
        });
        return;
      }
      setAnalysisResult(data);
    };
    reader.onerror = () => {
        setIsLoading(false);
        isSubmitting.current = false;
        toast({
            title: "File Read Error",
            description: "Could not read the selected file. Please try again.",
            variant: "destructive",
        })
    }
  }

  if (isLoading) {
    return <VidyatejLoading text="Analyzing your resume... This may take a moment if the model is busy." />
  }
  
  if (analysisResult) {
    return <ResumeResults result={analysisResult} onReset={() => {
      setAnalysisResult(null);
      setSelectedFile(null);
      setError(null);
    }} />;
  }

  const isButtonDisabled = isLoading || !selectedFile || !!error || cooldown > 0;

  const getButtonText = () => {
    if (isLoading) return <> <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Analyzing... </>;
    if (cooldown > 0) return `Please wait ${cooldown}s`;
    return 'Analyze My Resume';
  }

  return (
      <form onSubmit={handleSubmit} className="space-y-4">
        <Card>
            <CardContent className="p-6">
                 <Label htmlFor="resume-upload" className="sr-only">Resume File</Label>
                <div className="relative">
                  <Input
                    id="resume-upload"
                    type="file"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    accept={ACCEPTED_FILE_TYPES.join(',')}
                    onChange={handleFileChange}
                    disabled={isLoading || cooldown > 0}
                  />
                  <div className="flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer bg-card hover:bg-muted/50 transition-colors">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center">
                        <UploadCloud className="w-10 h-10 mb-3 text-muted-foreground" />
                        {selectedFile && !error ? (
                            <p className="font-semibold text-primary">{selectedFile.name}</p>
                        ) : (
                            <>
                                <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                                <p className="text-xs text-muted-foreground">PDF, DOCX, PNG, JPG, or WEBP (MAX. 5MB)</p>
                            </>
                        )}
                    </div>
                  </div>
                </div>
                {error && <p className="mt-2 text-sm font-medium text-destructive">{error}</p>}
            </CardContent>
        </Card>
       
        <div className="text-center">
          <Button type="submit" size="lg" disabled={isButtonDisabled}>
            {getButtonText()}
          </Button>
        </div>
      </form>
  );
}
