'use client';

import { useState, useRef, ChangeEvent } from 'react';
import { UploadCloud, FileText, Bot, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { analyzeResumeAction } from '@/lib/actions';
import VidyatejLoading from '../VidyatejLoading';
import { motion } from 'framer-motion';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

export default function ResumeAnalyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
      // Allow PDF and DOCX files
      if (selectedFile.type === 'application/pdf' || selectedFile.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
        setFile(selectedFile);
        setFilePreview(selectedFile.name);
        setAnalysis(null);
      } else {
        toast({
          title: 'Invalid File Type',
          description: 'Please upload a PDF or DOCX file.',
          variant: 'destructive',
        });
      }
    }
  };

  const handleDragOver = (event: React.DragEvent) => {
    event.preventDefault();
  };

  const handleDrop = (event: React.DragEvent) => {
    event.preventDefault();
    const droppedFile = event.dataTransfer.files?.[0];
    if (droppedFile) {
        if (droppedFile.type === 'application/pdf' || droppedFile.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
            setFile(droppedFile);
            setFilePreview(droppedFile.name);
            setAnalysis(null);
        } else {
            toast({
                title: 'Invalid File Type',
                description: 'Please upload a PDF or DOCX file.',
                variant: 'destructive',
            });
        }
    }
  };

  const handleAnalyze = async () => {
    if (!file) {
      toast({
        title: 'No File Selected',
        description: 'Please upload your resume to be analyzed.',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);
    setAnalysis(null);

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const resumeDataUri = reader.result as string;
      
      const { data, error } = await analyzeResumeAction({ resumeDataUri });

      setIsLoading(false);

      if (error || !data) {
        let description = "Something went wrong while analyzing your resume. Please try again.";
        if (error?.includes("429")) {
          description = "You've made too many requests. Please wait a minute before trying again.";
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
      setAnalysis(data.feedbackReport);
    };
    reader.onerror = () => {
        setIsLoading(false);
        toast({
            title: "File Read Error",
            description: "Could not read the selected file. Please try again.",
            variant: "destructive",
        })
    }
  };
  
  const handleReset = () => {
    setFile(null);
    setFilePreview(null);
    setAnalysis(null);
    if(fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  }

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="font-headline text-4xl font-extrabold">AI Resume Analyzer</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          Get instant, AI-powered feedback on your resume. Upload your file to identify areas for improvement and boost your chances of landing an interview.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <Card className="md:sticky top-24">
          <CardHeader>
            <CardTitle>Upload Your Resume</CardTitle>
            <CardDescription>Upload your resume in PDF or DOCX format.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div
              className="border-2 border-dashed border-muted-foreground/50 rounded-lg p-8 text-center cursor-pointer hover:bg-accent transition-colors"
              onClick={() => fileInputRef.current?.click()}
              onDragOver={handleDragOver}
              onDrop={handleDrop}
            >
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                accept=".pdf,.docx"
              />
              <UploadCloud className="mx-auto h-12 w-12 text-muted-foreground" />
              <p className="mt-4 text-muted-foreground">
                {filePreview ? 'File selected:' : 'Drag & drop your file here, or click to select a file'}
              </p>
              {filePreview && <p className="mt-2 font-semibold text-primary">{filePreview}</p>}
            </div>
             <div className="flex gap-2">
                <Button onClick={handleAnalyze} disabled={isLoading || !file} className="w-full">
                  {isLoading ? 'Analyzing...' : 'Analyze Resume'}
                </Button>
                <Button onClick={handleReset} variant="outline" disabled={isLoading}>
                    <RefreshCw className="h-4 w-4" />
                </Button>
             </div>
          </CardContent>
        </Card>

        <div>
          {isLoading && <VidyatejLoading text="Analyzing your resume... The AI is reviewing your document for strengths and weaknesses." />}
          
          {!isLoading && !analysis && (
             <Alert>
                <Bot className="h-4 w-4" />
                <AlertTitle>Awaiting Analysis</AlertTitle>
                <AlertDescription>
                    Your AI-powered resume feedback report will appear here once you upload and analyze your resume.
                </AlertDescription>
            </Alert>
          )}

          {analysis && (
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
            >
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><FileText /> Feedback Report</CardTitle>
                        <CardDescription>Here is the AI-powered analysis of your resume with actionable suggestions.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="prose dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: analysis.replace(/\n/g, '<br />') }} />
                    </CardContent>
                </Card>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
