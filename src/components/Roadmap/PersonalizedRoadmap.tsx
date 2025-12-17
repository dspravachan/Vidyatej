
"use client";

import { useState, useEffect } from "react";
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
  Video,
  BookOpen,
  BrainCircuit,
  Building,
  GraduationCap,
  CalendarDays,
  BookMarked,
  Info,
  Download,
  CheckCircle,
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
import SkillVerificationQuiz from "./SkillVerificationQuiz";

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

  const [isLoading, setIsLoading] = useState(true);
  const [generationDate, setGenerationDate] = useState<string | null>(null);

  useEffect(() => {
    const fetchRoadmap = async () => {
      if (!formData || !skillGapAnalysis) {
        toast({ title: "Missing data", description: "Form or analysis data is missing.", variant: 'destructive'});
        setIsLoading(false);
        return;
      };

      setIsLoading(true);
      const generatedDate = new Date();
      setGenerationDate(generatedDate.toLocaleDateString("en-GB"));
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
            let description = "An error occurred while generating your personalized roadmap. Please try again.";
            if (error.includes("503")) {
                description = "The AI model is currently overloaded. Please wait a moment and try again.";
            } else if (error.includes("429")) {
                description = "You've made too many requests. Please wait a minute before trying again.";
            }

            toast({
              title: "Failed to Generate Roadmap",
              description: description,
              variant: "destructive",
            });
            setIsLoading(false);
            return;
        }

        setPersonalizedRoadmap(result);
      } catch (e: any) {
        console.error("Error generating roadmap:", e);
        
        toast({
          title: "An Unexpected Error Occurred",
          description: "Something went wrong while generating the roadmap. Please check the console and try again.",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };
    fetchRoadmap();
  }, [formData, skillGapAnalysis, toast, setPersonalizedRoadmap]);

  const handleFindJobs = () => {
    if (!formData) return;
    const skillsList = formData.skillLevels ? Object.keys(formData.skillLevels) : [];
    const careerRoadmapSummary = personalizedRoadmap ? JSON.stringify(personalizedRoadmap) : '';

    const query = new URLSearchParams({
      careerGoal: formData.careerGoal!,
      skills: skillsList.join(","),
      resumeSummary: careerRoadmapSummary,
    });

    router.push(`/find-jobs?${query.toString()}`);
  };

  const handleDownload = () => {
    window.print();
  };

  const getSectionContent = (sectionId: keyof GenerateCareerRoadmapOutput) => {
    if (!personalizedRoadmap) return null;

    switch (sectionId) {
      case "motivationalNudge":
        return <p className="italic">"{personalizedRoadmap.motivationalNudge}"</p>;
      case "skillsToMaster":
        return (
          <ul className="list-disc pl-5 space-y-1">
            {personalizedRoadmap.skillsToMaster.map((skill, i) => (
              <li key={`skill-${i}`}>{skill}</li>
            ))}
          </ul>
        );
      case "toolsToMaster":
        return (
          <ul className="list-disc pl-5 space-y-1">
            {personalizedRoadmap.toolsToMaster.map((tool, i) => (
              <li key={`tool-${i}`}>{tool}</li>
            ))}
          </ul>
        );
      case "estimatedTimeline":
        return (
          <Accordion type="single" collapsible className="w-full">
            {personalizedRoadmap.estimatedTimeline.map((phase, i) => (
              <AccordionItem value={`item-${i}`} key={i}>
                <AccordionTrigger className="font-semibold text-left">
                  {phase.phase} ({phase.startDate} - {phase.endDate})
                </AccordionTrigger>
                <AccordionContent className="pl-2">
                  <ul className="list-disc list-inside space-y-1 pl-4">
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
                <TableHead>Task</TableHead>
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
          <ul className="list-disc pl-5 space-y-1">
            {personalizedRoadmap.certificationBank.map((cert, i) => (
              <li key={`cert-${i}`}>{cert}</li>
            ))}
          </ul>
        );
      case "projectIdeas":
        return (
            <ul className="list-disc pl-5 space-y-1">
                {personalizedRoadmap.projectIdeas.map((project, i) => (
                    <li key={`project-${i}`}>{project}</li>
                ))}
            </ul>
        );
      case "resumeOutline":
        return (
            <ul className="list-disc pl-5 space-y-1">
                {personalizedRoadmap.resumeOutline.map((item, i) => (
                    <li key={`resume-${i}`}>{item}</li>
                ))}
            </ul>
        );
      case "interviewQuestions":
        return (
          <ul className="list-disc pl-5 space-y-1">
            {personalizedRoadmap.interviewQuestions.map((q, i) => (
              <li key={`q-${i}`}>{q}</li>
            ))}
          </ul>
        );
      case "careerGrowthPaths":
        return (
          <ul className="list-disc pl-5 space-y-1">
            {personalizedRoadmap.careerGrowthPaths.map((role, i) => (
              <li key={`role-${i}`}>{role}</li>
            ))}
          </ul>
        );
      case "jobMarketInsights":
        return <p>{personalizedRoadmap.jobMarketInsights}</p>;
      default:
        return null;
    }
  };

  if (isLoading) {
    return <VidyatejLoading className="h-96" text="Crafting your personalized career roadmap... This may take a moment."/>;
  }

  if (!personalizedRoadmap) {
    return (
      <div className="flex flex-col items-center justify-center text-center p-8 h-96">
        <Card className="p-8">
          <CardHeader>
            <CardTitle>Oops! Something went wrong.</CardTitle>
          </CardHeader>
          <CardContent>
            <p>We couldn't generate your roadmap. Please try again.</p>
            <Button onClick={reset} className="mt-4">
              <RefreshCw className="mr-2 h-4 w-4" /> Start Over
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <>
      <div className="no-print space-y-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex flex-wrap items-center justify-center md:justify-between gap-4">
              <div className="text-center md:text-left">
                <h1 className="font-headline text-3xl font-bold">
                  Your Career Roadmap
                </h1>
                <p className="text-muted-foreground">
                  Personalized for: {formData.careerGoal}
                </p>              </div>
              <div className="flex flex-wrap gap-2 justify-center">
                <Button onClick={() => setCurrentStep(0)} variant="outline">
                  <RefreshCw className="mr-2 h-4 w-4" /> Start Over
                </Button>
                <Button onClick={handleFindJobs}>
                  <Briefcase className="mr-2 h-4 w-4" /> Find Jobs
                </Button>
                <Button onClick={handleDownload} variant="secondary">
                  <Download className="mr-2 h-4 w-4" /> Download PDF
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        id="printable-area-container"
        className="mt-8"
      >
        <div id="printable-area" className="space-y-8">
          <div className="print-header hidden">
            <VidyatejLogo />
            <p className="text-muted-foreground text-sm">
              Igniting Bright Futures
            </p>
          </div>
          
          <div className="text-center mb-8 hidden print:block">
            <h1 className="font-headline text-4xl font-bold">
              Vidyatej Career Roadmap for {formData.careerGoal}
            </h1>
            <p className="text-xs text-muted-foreground">
              Generated on: {generationDate}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 printable-grid">
            {roadmapSections.map((section, index) => {
              const content = getSectionContent(section.id as keyof GenerateCareerRoadmapOutput);
              if (!content) return null;

              return (
                <motion.div
                  key={section.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex"
                >
                  <Card className="w-full printable-card">
                    <CardHeader>
                      <CardTitle className="flex items-center text-xl font-headline">
                        <section.icon className="mr-3 h-6 w-6 text-primary" />
                        {section.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground prose prose-sm max-w-none">
                      {content}
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
             <motion.div
                key="skill-verification"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: roadmapSections.length * 0.05 }}
                className="flex md:col-span-2 lg:col-span-3"
            >
                <Card className="w-full printable-card">
                    <CardHeader>
                        <CardTitle className="flex items-center text-xl font-headline">
                            <CheckCircle className="mr-3 h-6 w-6 text-primary" />
                            Skill Verification
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-3">
                            <CardDescription>Test your understanding of the core skills you’re learning!</CardDescription>
                            <div className="flex flex-wrap gap-2">
                                {personalizedRoadmap.skillsToMaster.map(skill => (
                                    <SkillVerificationQuiz key={skill} skill={skill} />
                                ))}
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </>
  );
}
