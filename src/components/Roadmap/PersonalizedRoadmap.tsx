
"use client";

import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import {
  Lightbulb,
  Briefcase,
  Wrench,
  FileText,
  MessageSquare,
  TrendingUp,
  RefreshCw,
  Target,
  BarChart,
  CalendarClock,
  GraduationCap,
  CalendarDays,
  Download,
} from "lucide-react";
import type { GenerateCareerRoadmapOutput } from "@/lib/types";
import {
  generateCareerRoadmapAction,
} from "@/lib/actions";
import { GenerateCareerRoadmapInput } from "@/lib/types";
import { useRouter } from "next/navigation";
import { useRoadmap } from "@/contexts/RoadmapContext";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import VidyatejLogo from "../VidyatejLogo";
import VidyatejLoading from "../VidyatejLoading";

const roadmapSections = [
  { id: "motivationalNudge", title: "Motivational Nudge", icon: Lightbulb },
  { id: "skillsToMaster", title: "Skills To Master", icon: Wrench },
  { id: "toolsToMaster", title: "Tools to Master", icon: Briefcase },
  {
    id: "estimatedTimeline",
    title: "Estimated Timeline",
    icon: CalendarClock,
  },
  { id: "weeklyPlanner", title: "Weekly Planner", icon: CalendarDays },
  {
    id: "certificationBank",
    title: "Certification Bank",
    icon: GraduationCap,
  },
  { id: "projectIdeas", title: "Project Ideas", icon: Target },
  { id: "resumeOutline", title: "Resume Outline", icon: FileText },
  {
    id: "interviewQuestions",
    title: "Interview Questions",
    icon: MessageSquare,
  },
  { id: "careerGrowthPaths", title: "Career Growth Path", icon: TrendingUp },
  {
    id: "jobMarketInsights",
    title: "Job Market Insights",
    icon: BarChart,
  },
];

export default function PersonalizedRoadmap() {
  const { formData, skillGapAnalysis, setPersonalizedRoadmap, personalizedRoadmap, setCurrentStep, reset } = useRoadmap();
  const { toast } = useToast();
  const router = useRouter();

  const [isLoading, setIsLoading] = useState(!personalizedRoadmap);
  const [generationDate, setGenerationDate] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const hasStartedFetch = useRef(false);

  useEffect(() => {
    if (cooldown > 0) {
      const timer = setTimeout(() => setCooldown(cooldown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [cooldown]);

  useEffect(() => {
    const fetchRoadmap = async () => {
      if (!formData || !skillGapAnalysis) {
        toast({ title: "Missing data", description: "Form or analysis data is missing.", variant: 'destructive'});
        setIsLoading(false);
        return;
      };

      if (hasStartedFetch.current || personalizedRoadmap) return;
      hasStartedFetch.current = true;

      setIsLoading(true);
      setErrorMessage(null);
      const generatedDate = new Date();
      setGenerationDate(generatedDate.toLocaleDateString("en-GB"));

      // Initial delay to avoid hitting RPM limits when transitioning from skill analysis
      await new Promise(resolve => setTimeout(resolve, 3000));

      try {
        const input: GenerateCareerRoadmapInput = {
          stream: formData.stream!,
          branch: formData.branch!,
          yearOfStudy: formData.yearOfStudy!,
          careerGoal: formData.careerGoal!,
          expectedSalaryRange: formData.expectedSalaryRange!,
          skillLevels: formData.skillLevels!,
          skillGapAnalysis: skillGapAnalysis,
        };
        const {data: result, error} = await generateCareerRoadmapAction(input);

        if (error || !result) {
            let title = "Failed to Generate Roadmap";
            let description = error || "Something went wrong.";
            
            if (error?.includes("429") || error?.toLowerCase().includes("too many requests")) {
              description = "You've made too many requests. Please wait a minute.";
              setCooldown(60);
            } else if (error?.includes("503") || error?.toLowerCase().includes("overloaded") || error?.toLowerCase().includes("high demand")) {
              title = "Model Under High Demand";
              description = "The AI model is currently busy. We'll wait a few seconds before you can retry.";
              setCooldown(15);
            }
            
            setErrorMessage(description);
            toast({
              title,
              description,
              variant: "destructive",
            });
            hasStartedFetch.current = false;
            setIsLoading(false);
            return;
        }

        setPersonalizedRoadmap(result);
      } catch (e: any) {
        const msg = e instanceof Error ? e.message : "An unexpected error occurred.";
        setErrorMessage(msg);
        toast({
          title: "An Unexpected Error Occurred",
          description: msg,
          variant: "destructive",
        });
        hasStartedFetch.current = false;
      } finally {
        setIsLoading(false);
      }
    };

    if (!personalizedRoadmap) {
      fetchRoadmap();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleFindJobs = () => {
    if (!formData || !skillGapAnalysis) return;

    const resumeSummary = `Candidate Profile: Goal: ${formData.careerGoal}, Stream: ${formData.stream}, Branch: ${formData.branch}, Year: ${formData.yearOfStudy}. Skills: ${Object.keys(formData.skillLevels || {}).join(', ')}.`;

    const query = new URLSearchParams({
      careerGoal: formData.careerGoal!,
      resumeSummary: resumeSummary,
    });

    router.push(`/find-jobs?${query.toString()}`);
  };

  const handleDownload = () => {
    window.print();
  };
  
  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };


  const getSectionContent = (sectionId: keyof GenerateCareerRoadmapOutput) => {
    if (!personalizedRoadmap) return null;

    switch (sectionId) {
      case "motivationalNudge":
        return <p className="italic text-lg text-foreground/90">"{personalizedRoadmap.motivationalNudge}"</p>;
      case "skillsToMaster":
        return (
          <div className="flex flex-wrap gap-2">
            {personalizedRoadmap.skillsToMaster.map((skill, i) => (
              <span key={`skill-${i}`} className="bg-primary/10 text-primary-foreground/90 px-3 py-1 rounded-full text-sm font-medium">{skill}</span>
            ))}
          </div>
        );
      case "toolsToMaster":
         return (
          <div className="flex flex-wrap gap-2">
            {personalizedRoadmap.toolsToMaster.map((tool, i) => (
              <span key={`tool-${i}`} className="bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-sm font-medium">{tool}</span>
            ))}
          </div>
        );
      case "estimatedTimeline":
        return (
          <Accordion type="single" collapsible className="w-full">
            {personalizedRoadmap.estimatedTimeline.map((phase, i) => (
              <AccordionItem value={`item-${i}`} key={i}>
                <AccordionTrigger className="font-semibold text-left text-base">
                  {phase.phase} ({phase.duration})
                </AccordionTrigger>
                <AccordionContent className="pl-2">
                  <ul className="list-disc list-inside space-y-2 pl-4 text-foreground/80">
                    {phase.tasks.map((task, j) => (
                      <li key={j}>{task}</li>
                    ))}
                  </ul>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        );
      case "weeklyPlanner":
        return (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Suggested Weekly Task</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {personalizedRoadmap.weeklyPlanner.map((task, i) => (
                <TableRow key={i}>
                  <TableCell>{task}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        );
      case "certificationBank":
        return (
          <ul className="list-disc pl-5 space-y-2">
            {personalizedRoadmap.certificationBank.map((cert, i) => (
              <li key={`cert-${i}`}>{cert}</li>
            ))}
          </ul>
        );
      case "projectIdeas":
        return (
            <ul className="list-disc pl-5 space-y-2">
                {personalizedRoadmap.projectIdeas.map((project, i) => (
                    <li key={`project-${i}`}>{project}</li>
                ))}
            </ul>
        );
      case "resumeOutline":
        return (
            <ul className="list-disc pl-5 space-y-2">
                {personalizedRoadmap.resumeOutline.map((item, i) => (
                    <li key={`resume-${i}`}>{item}</li>
                ))}
            </ul>
        );
      case "interviewQuestions":
        return (
          <ol className="list-decimal pl-5 space-y-2">
            {personalizedRoadmap.interviewQuestions.map((q, i) => (
              <li key={`q-${i}`}>{q}</li>
            ))}
          </ol>
        );
      case "careerGrowthPaths":
        return (
          <ul className="list-disc pl-5 space-y-2">
            {personalizedRoadmap.careerGrowthPaths.map((role, i) => (
              <li key={`role-${i}`}>{role}</li>
            ))}
          </ul>
        );
      case "jobMarketInsights":
        return <p className="leading-relaxed">{personalizedRoadmap.jobMarketInsights}</p>;
      default:
        return null;
    }
  };

  if (isLoading) {
    return <VidyatejLoading className="h-96" text="Crafting your personalized career roadmap... If the model is under high demand, this may take up to a minute."/>;
  }

  if (errorMessage || !personalizedRoadmap) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-8 h-96">
        <Card className="p-8 max-w-md">
          <CardHeader>
            <CardTitle className="text-destructive">Roadmap Generation Failed</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{errorMessage || "Something went wrong while generating the roadmap."}</p>
            <Button onClick={reset} className="mt-6 w-full" disabled={cooldown > 0}>
              <RefreshCw className={`mr-2 h-4 w-4 ${cooldown > 0 ? '' : ''}`} /> 
              {cooldown > 0 ? `Retry in ${cooldown}s` : 'Start Over'}
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <>
    <div className="text-center mb-8 no-print" id="page-header">
         <h1 className="font-headline text-3xl font-bold">
          Your Career Roadmap
        </h1>
        <p className="text-muted-foreground mt-1">
          Personalized for: {formData.careerGoal}
        </p>
    </div>

    <div className="flex flex-col md:flex-row gap-8">
        <aside className="w-full md:w-1/3 lg:w-1/4 md:sticky top-24 self-start no-print">
             <Card className="p-4">
                 <h3 className="font-headline text-lg mb-4">Roadmap Sections</h3>
                 <nav className="space-y-1">
                    {roadmapSections.map(section => (
                        <Button
                            key={section.id}
                            variant="ghost"
                            className="w-full justify-start"
                            onClick={() => scrollToSection(section.id)}
                        >
                            <section.icon className="mr-3 h-4 w-4" />
                            {section.title}
                        </Button>
                    ))}
                </nav>
                 <hr className="my-4"/>
                 <div className="space-y-2">
                    <Button onClick={handleFindJobs} className="w-full">
                        <Briefcase className="mr-2 h-4 w-4" /> Find Jobs
                    </Button>
                     <Button onClick={handleDownload} variant="secondary" className="w-full">
                        <Download className="mr-2 h-4 w-4" /> Download as PDF
                    </Button>
                     <Button onClick={() => setCurrentStep(1)} variant="outline" className="w-full">
                        <RefreshCw className="mr-2 h-4 w-4" /> View Skill Gaps
                    </Button>
                 </div>
             </Card>
        </aside>

        <main className="w-full md:w-2/3 lg:w-3/4">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                id="printable-area-container"
            >
                <div id="printable-area" className="space-y-8">
                <div className="print-header hidden">
                    <div className="flex items-center gap-4">
                        <VidyatejLogo />
                        <div className="border-l pl-4">
                             <h1 className="font-headline text-2xl font-bold">
                                Vidyatej Career Roadmap
                            </h1>
                            <p className="text-sm text-muted-foreground">
                                For: {formData.careerGoal} | Generated on: {generationDate}
                            </p>
                        </div>
                    </div>
                    <hr className="my-4"/>
                </div>

                {roadmapSections.map((section, index) => {
                    const content = getSectionContent(section.id as keyof GenerateCareerRoadmapOutput);
                    if (!content) return null;

                    return (
                        <motion.div
                        key={section.id}
                        id={section.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="flex scroll-mt-24"
                        >
                        <Card className="w-full printable-card">
                            <CardHeader>
                            <CardTitle className="flex items-center text-xl font-headline">
                                <section.icon className="mr-3 h-5 w-5 text-primary" />
                                {section.title}
                            </CardTitle>
                            </CardHeader>
                            <CardContent className="text-muted-foreground prose prose-sm max-w-none dark:prose-invert">
                            {content}
                            </CardContent>
                        </Card>
                        </motion.div>
                    );
                })}
                </div>
            </motion.div>
        </main>
    </div>
    </>
  );
}
