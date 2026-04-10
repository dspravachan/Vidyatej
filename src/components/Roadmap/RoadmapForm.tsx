"use client";

import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowLeft, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import {
  FormData,
  initialFormData,
  streams,
  branches,
  yearsOfStudy,
  careerGoals,
  salaryRanges,
  Stream,
} from "@/lib/constants";
import { analyzeSkillGapsAction } from "@/lib/actions";
import { Card, CardContent } from "@/components/ui/card";
import { useRoadmap } from "@/contexts/RoadmapContext";
import VidyatejLoading from "../VidyatejLoading";

const skillQuestions = [
  { id: "communicationSkills", icon: "🗣️", label: "Communication & Presentation Skills", question: "How comfortable are you presenting ideas or speaking in groups?" },
  { id: "problemSolvingSkills", icon: "🧩", label: "Problem-Solving Ability", question: "How easily can you break down and solve technical or real-world problems?" },
  { id: "teamworkSkills", icon: "🤝", label: "Teamwork & Collaboration", question: "How well do you work with teams, share ideas, and contribute to projects?" },
  { id: "creativitySkills", icon: "🎨", label: "Creativity & Innovation", question: "How often do you come up with new ideas or unique approaches?" },
  { id: "analyticalSkills", icon: "📊", label: "Analytical Thinking", question: "How strong are your logical and mathematical reasoning abilities?" },
  { id: "codingSkills", icon: "💻", label: "Coding / Programming Skills", question: "How confident are you in writing and debugging code?", technical: true },
] as const;

const ratingOptions = [
  { label: "Beginner", stars: "⭐" },
  { label: "Intermediate", stars: "⭐⭐" },
  { label: "Advanced", stars: "⭐⭐⭐" },
] as const;

type Step = "stream" | "branch" | "year" | "goal" | "salary" | "skills" | "summary";

interface SelectionCardProps {
  label: string;
  isSelected: boolean;
  onClick: () => void;
  className?: string;
  icon?: React.ReactNode;
}

const SelectionCard = ({ label, isSelected, onClick, className, icon }: SelectionCardProps) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={onClick}
    className={`p-4 border rounded-2xl cursor-pointer transition-all duration-200 shadow-sm flex items-center justify-center ${
      isSelected
        ? "bg-primary/20 border-primary ring-2 ring-primary shadow-lg"
        : "bg-card hover:bg-accent/50 hover:shadow-md"
    } ${className}`}
  >
    {icon}
    <p className="font-medium text-center text-lg">{label}</p>
  </motion.div>
);


export default function RoadmapForm() {
  const { setFormData, setSkillGapAnalysis, setCurrentStep, isLoading, setIsLoading, setError } = useRoadmap();
  const [step, setStep] = useState<Step>("stream");
  const [localFormData, setLocalFormData] = useState<FormData>(initialFormData);
  const [currentSkillIndex, setCurrentSkillIndex] = useState(0);
  const [cooldown, setCooldown] = useState(0);
  const { toast } = useToast();
  const isSubmitting = useRef(false);

  useEffect(() => {
    if (cooldown > 0) {
      const timer = setTimeout(() => setCooldown(cooldown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [cooldown]);

  const handleUpdate = (update: Partial<FormData>) => {
    setLocalFormData((prev) => ({ ...prev, ...update }));
  };

  const prevStepTransition = (): Step => {
    if (step === 'skills' && currentSkillIndex > 0) {
      setCurrentSkillIndex(i => i - 1);
      return 'skills';
    }
    switch (step) {
      case 'summary': return 'skills';
      case 'skills': return 'salary';
      case 'salary': return 'goal';
      case 'goal': return 'year';
      case 'year': return 'branch';
      case 'branch': return 'stream';
      default: return 'stream';
    }
  };

  const isTechnicalStream = localFormData.stream ? ["Engineering", "MCA"].includes(localFormData.stream) : false;
  const applicableSkills = skillQuestions.filter(q => !q.technical || isTechnicalStream);

  const handleSkillSelect = (level: "Beginner" | "Intermediate" | "Advanced") => {
    const currentSkill = applicableSkills[currentSkillIndex];
    const skillLevels = {
        ...localFormData.skillLevels,
        [currentSkill.label]: level
    }
    handleUpdate({ [currentSkill.id]: level, skillLevels });

    if (currentSkillIndex < applicableSkills.length - 1) {
      setCurrentSkillIndex(currentSkillIndex + 1);
    } else {
      setStep("summary");
    }
  };

  const handleSubmit = async () => {
    if (isSubmitting.current || cooldown > 0) return;

    setIsLoading(true);
    setError(null);
    setFormData(localFormData);
    isSubmitting.current = true;

    try {
      const { data: analysisResult, error } = await analyzeSkillGapsAction({
        careerGoal: localFormData.careerGoal!,
        skillLevels: localFormData.skillLevels!,
      });

      if (error || !analysisResult) {
        let description = "Something went wrong while analyzing your skills. Please try again.";
        if (error?.includes("429") || error?.toLowerCase().includes("rate limit") || error?.toLowerCase().includes("too many requests")) {
          description = "You've made too many requests. Please wait a minute before trying again.";
          setCooldown(60);
        } else if (error?.includes("503") || error?.toLowerCase().includes("overloaded")) {
            description = "The AI model is currently overloaded. Please wait a moment and try again.";
        }
        
        toast({
          title: "Analysis Failed",
          description: description,
          variant: "destructive",
        });
        setError("Failed to analyze skills. Please try again.");
        return;
      }
      
      setSkillGapAnalysis(analysisResult);
      setCurrentStep(1);

    } catch (e: any) {
        toast({
            title: "An Unexpected Error Occurred",
            description: "Something went wrong. Please check the console for details and try again.",
            variant: "destructive",
        });
        setError("An unexpected error occurred.");
    } finally {
        setIsLoading(false);
        isSubmitting.current = false;
    }
  };

  const totalSteps = 5 + applicableSkills.length;
  const completedSteps = step === 'stream' ? 0 :
                         step === 'branch' ? 1 :
                         step === 'year' ? 2 :
                         step === 'goal' ? 3 :
                         step === 'salary' ? 4 :
                         step === 'skills' ? 5 + currentSkillIndex : 
                         step === 'summary' ? totalSteps : 0;

  if (isLoading) {
    return <VidyatejLoading text="Analyzing your skills to find the gaps..." />;
  }
  
  const isButtonDisabled = isLoading || cooldown > 0;
  const getButtonText = () => {
      if (isLoading) return <> <Loader2 className="mr-2 h-5 w-5 animate-spin" /> Analyzing... </>;
      if (cooldown > 0) return `Please wait ${cooldown}s`;
      return <> Continue to Skill Gap Analysis <ArrowRight className="ml-2 h-5 w-5" /> </>;
  }

  const renderContent = () => {
    switch (step) {
      case "stream":
        return <StepSelection title="Which stream are you studying in?" options={streams} onSelect={(val) => { handleUpdate({ stream: val as Stream, branch: null, yearOfStudy: null, careerGoal: null }); setStep("branch"); }} />;
      case "branch":
        return <StepSelection title="And your branch/specialization?" options={branches[localFormData.stream!]} onSelect={(val) => { handleUpdate({ branch: val, careerGoal: null }); setStep("year"); }} />;
      case "year":
        return <StepSelection title="What year are you in?" options={yearsOfStudy[localFormData.stream!]} onSelect={(val) => { handleUpdate({ yearOfStudy: val }); setStep("goal"); }} />;
      case "goal":
        const goals = careerGoals[localFormData.stream as Stream]?.[localFormData.branch as keyof typeof careerGoals[Stream]] || [];
        return <StepSelection title="What is your ultimate career goal?" options={goals} onSelect={(val) => { handleUpdate({ careerGoal: val }); setStep("salary"); }} />;
      case "salary":
        return <StepSelection title="What is your expected salary range?" options={salaryRanges} onSelect={(val) => { handleUpdate({ expectedSalaryRange: val as typeof salaryRanges[number] }); setStep("skills"); }} />;
      case "skills":
        return <SkillRatingStep />;
      case "summary":
        return <SummaryStep />;
      default: return null;
    }
  };

  const StepSelection = ({ title, options, onSelect }: { title: string, options: readonly string[], onSelect: (val: string) => void }) => (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
      <h2 className="font-headline text-3xl mb-6 text-center">{title}</h2>
      <div className="grid grid-cols-2 md:grid-cols-2 gap-4 max-w-lg mx-auto">
        {options.map((opt) => (
          <SelectionCard
             key={opt}
             label={opt}
             isSelected={false}
             onClick={() => onSelect(opt)}
          />
        ))}
      </div>
    </motion.div>
  );
  
  const SummaryStep = () => (
    <motion.div key="summary" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5, ease: "easeOut" }}>
        <Card className="rounded-2xl shadow-lg">
            <CardContent className="p-6">
                 <div className="text-center">
                    <h2 className="font-headline text-2xl mb-4">Awesome! Here’s what I’ve learned about your skill profile so far 👇</h2>
                </div>
                <ul className="space-y-2 text-lg">
                    {applicableSkills.map(skill => (
                        <li key={skill.id} className="flex justify-between items-center bg-muted/50 p-3 rounded-lg">
                            <span>{skill.icon} {skill.label}</span>
                            <span className="font-semibold">{localFormData[skill.id as keyof FormData]}</span>
                        </li>
                    ))}
                </ul>
                <div className="flex justify-center mt-6">
                    <Button size="lg" onClick={handleSubmit} disabled={isButtonDisabled} className="rounded-2xl shadow-lg">
                        {getButtonText()}
                    </Button>
                </div>
            </CardContent>
        </Card>
    </motion.div>
  );

  const SkillRatingStep = () => (
    <div className="max-w-2xl mx-auto">
      <AnimatePresence mode="wait">
            <motion.div key={currentSkillIndex} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} transition={{ duration: 0.4, ease: "easeInOut" }}>
              <ChatMessage role="assistant">
                <p className="text-2xl font-semibold">{applicableSkills[currentSkillIndex].icon} {applicableSkills[currentSkillIndex].label}</p>
                <p className="mt-2 text-lg text-muted-foreground">{applicableSkills[currentSkillIndex].question}</p>
              </ChatMessage>
               <div className="mt-6 flex flex-col sm:flex-row justify-center gap-4">
                {ratingOptions.map(opt => (
                    <motion.div key={opt.label} whileHover={{ scale: 1.05 }} className="w-full sm:w-auto">
                    <Button
                         size="lg"
                         variant="outline"
                        className="w-full text-lg bg-card text-card-foreground rounded-2xl h-16 shadow-md border-2 border-transparent hover:border-primary hover:bg-primary/10 transition-all duration-300"
                        onClick={() => handleSkillSelect(opt.label as "Beginner" | "Intermediate" | "Advanced")}
                    >
                        {opt.stars} {opt.label}
                    </Button>
                    </motion.div>
                ))}
              </div>
            </motion.div>
      </AnimatePresence>
    </div>
  );

  const ChatMessage = ({ role, children }: { role: 'assistant' | 'user', children: React.ReactNode }) => (
    <motion.div
       initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.5 }}
      className={`p-6 rounded-2xl max-w-xl mx-auto shadow-md ${
        role === 'assistant' ? 'bg-card' : 'bg-blue-100'
      }`}
    >
      {children}
    </motion.div>
  );

  return (
    <div className="space-y-8">
       {step === 'stream' && (
         <div className="text-center">
            <h1 className="text-3xl font-headline font-bold">Let’s create your personalized career roadmap!</h1>
            <p className="text-muted-foreground mt-2">Please answer a few short questions to help us understand your goals.</p>
        </div>
       )}
      
        <>
            <div className="flex items-center gap-4">
                {step !== 'stream' && (
                    <Button variant="ghost" size="icon" onClick={() => {
                        if (step === 'skills' && currentSkillIndex > 0) {
                            setCurrentSkillIndex(i => i-1);
                        } else if (step === 'summary') {
                            setStep('skills');
                        }
                        else {
                            setStep(prevStepTransition());
                        }
                    }}>
                        <ArrowLeft />
                    </Button>
                )}
                <Progress value={(completedSteps / totalSteps) * 100} className="w-full h-2" />
            </div>
            {step === 'skills' && (
                 <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
                    <p className="text-center text-xl text-muted-foreground">
                        Let’s evaluate your current skill levels — this helps me understand your strengths and learning path better!
                    </p>
                </motion.div>
            )}
            <div className="p-6 bg-transparent rounded-lg min-h-[400px] flex items-center justify-center">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={step + currentSkillIndex}
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ duration: 0.3 }}
                        className="w-full"
                    >
                        {renderContent()}
                    </motion.div>
                </AnimatePresence>
            </div>
        </>
    </div>
  );
}
