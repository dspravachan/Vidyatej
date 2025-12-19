'use client';

import { useState, useRef, ChangeEvent } from 'react';
import { UploadCloud, FileText, Bot, RefreshCw, CheckCircle, XCircle, ThumbsUp, TrendingUp, NotebookPen, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { resumeImprovementSuggestionsAction } from '@/lib/actions';
import VidyatejLoading from '../VidyatejLoading';
import { motion } from 'framer-motion';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { ResumeImprovementSuggestionsOutput } from '@/lib/types';
import { Progress } from '../ui/progress';

const ScoreRing = ({ score }: { score: number }) => {
    const percentage = (score / 10) * 100;
    let colorClass = 'text-green-500';
    if (score < 5) {
        colorClass = 'text-red-500';
    } else if (score < 7) {
        colorClass = 'text-yellow-500';
    }

    return (
        <div className="relative h-32 w-32">
            <svg className="h-full w-full" viewBox="0 0 100 100">
                <circle
                    className="stroke-current text-gray-200 dark:text-gray-700"
                    strokeWidth="10"
                    cx="50"
                    cy="50"
                    r="40"
                    fill="transparent"
                ></circle>
                <motion.circle
                    className={`stroke-current ${colorClass}`}
                    strokeWidth="10"
                    strokeLinecap="round"
                    cx="50"
                    cy="50"
                    r="40"
                    fill="transparent"
                    strokeDasharray={2 * Math.PI * 40}
                    strokeDashoffset={2 * Math.PI * 40 * (1 - percentage / 100)}
                    initial={{ strokeDashoffset: 2 * Math.PI * 40 }}
                    animate={{ strokeDashoffset: 2 * Math.PI * 40 * (1 - percentage / 100) }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                ></motion.circle>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
                <span className={`text-3xl font-bold ${colorClass}`}>{score.toFixed(1)}</span>
            </div>
        </div>
    );
};

const FeedbackSection = ({ title, items, icon, variant }: { title: string; items: string[]; icon: React.ReactNode, variant: 'positive' | 'negative' }) => {
  const borderColor = variant === 'positive' ? 'border-green-500/50' : 'border-red-500/50';
  const textColor = variant === 'positive' ? 'text-green-500' : 'text-red-500';

  return (
    <Card className={`bg-card/50 ${borderColor}`}>
        <CardHeader>
            <CardTitle className={`flex items-center gap-2 ${textColor}`}>
                {icon}
                {title}
            </CardTitle>
        </CardHeader>
        <CardContent>
            <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground">
                {items.map((item, index) => (
                    <li key={index}>{item}</li>
                ))}
            </ul>
        </CardContent>
    </Card>
  );
};


export default function ResumeAnalyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState<ResumeImprovementSuggestionsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selectedFile = event.target.files?.[0];
    if (selectedFile) {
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
      const fileDataUri = reader.result as string;
      
      const { data, error } = await resumeImprovementSuggestionsAction({ fileDataUri });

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
      setAnalysis(data);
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
          Get instant, AI-powered feedback on your resume. Upload your file to see your score based on the Vidyatej Standard and get actionable advice.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
        <Card className="md:sticky top-24 md:col-span-1">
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
                {filePreview ? 'File selected:' : 'Drag & drop or click to upload'}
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

        <div className="md:col-span-2 space-y-8">
          {isLoading && <VidyatejLoading text="Analyzing your resume... The AI is reviewing your document against the Vidyatej Standard." />}
          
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
                className="space-y-8"
            >
                <Card className="overflow-hidden">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><GraduationCap /> Vidyatej Standard Report</CardTitle>
                        <CardDescription>Here is the AI-powered analysis of your resume.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                            <div className="flex flex-col items-center justify-center">
                                <ScoreRing score={analysis.score} />
                                <p className="text-sm text-muted-foreground mt-2">Overall Score</p>
                            </div>
                            <div className="flex flex-col items-center justify-center p-4 bg-card rounded-lg">
                                <h3 className="text-2xl font-bold text-primary">{analysis.rank}</h3>
                                <p className="text-sm text-muted-foreground mt-1">Calculated Rank</p>
                            </div>
                            <div className="flex flex-col items-center justify-center p-4 bg-card rounded-lg">
                                {analysis.ats_friendly === 'Yes' ? (
                                    <CheckCircle className="h-10 w-10 text-green-500 mb-2" />
                                ) : (
                                    <XCircle className="h-10 w-10 text-red-500 mb-2" />
                                )}
                                <h3 className="text-lg font-semibold">{analysis.ats_friendly === 'Yes' ? "ATS Friendly" : "Not ATS Friendly"}</h3>
                                <p className="text-xs text-muted-foreground">Applicant Tracking System</p>
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter>
                         <p className="text-sm text-muted-foreground italic text-center w-full">"{analysis.final_summary}"</p>
                    </CardFooter>
                </Card>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <FeedbackSection title="What's Good" items={analysis.whats_good} icon={<ThumbsUp />} variant="positive" />
                  <FeedbackSection title="Areas to Improve" items={analysis.to_improve} icon={<TrendingUp />} variant="negative" />
                </div>
                
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><NotebookPen /> Actionable Suggestions</CardTitle>
                        <CardDescription>Follow these steps to improve your score and make your resume stand out.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ul className="list-decimal pl-5 space-y-3 text-muted-foreground">
                            {analysis.actionable_suggestions.map((item, index) => (
                                <li key={index} className="prose prose-sm dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: item.replace(/\n/g, '<br />') }}/>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}
