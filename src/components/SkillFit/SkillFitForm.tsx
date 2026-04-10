'use client';

import { useState, useEffect, useRef } from "react";
import Link from 'next/link';
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import {
  streams,
  branches,
  yearsOfStudy,
  careerGoals,
  salaryRanges,
  type Stream,
  relevantSkillsByGoal
} from "@/lib/constants";
import { generateSkillTestAction } from "@/lib/actions";
import type { GenerateSkillTestOutput, GenerateSkillTestInput } from "@/lib/types";
import { cn } from "@/lib/utils";
import PageHeader from "../shared/PageHeader";

interface SelectionCardProps {
  label: string;
  isSelected: boolean;
  onClick: () => void;
  className?: string;
}

const SelectionCard = ({ label, isSelected, onClick, className }: SelectionCardProps) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    whileTap={{ scale: 0.95 }}
    onClick={onClick}
    className={cn(
      "p-4 border rounded-2xl cursor-pointer transition-all duration-200 shadow-sm flex items-center justify-center text-center",
      isSelected
        ? "bg-primary/20 border-primary ring-2 ring-primary shadow-lg"
        : "bg-card hover:bg-accent/50 hover:shadow-md",
      className
    )}
  >
    <p className="font-medium text-lg">{label}</p>
  </motion.div>
);

interface SkillFitFormProps {
  onTestStart: (inputs: GenerateSkillTestInput, testData: GenerateSkillTestOutput | null) => void;
  onLoading: () => void;
}

type SkillFitFormData = Partial<GenerateSkillTestInput & { stream: Stream, branch: string, yearOfStudy: string, careerGoal: string }>;

export default function SkillFitForm({
  onTestStart,
  onLoading,
}: SkillFitFormProps) {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<SkillFitFormData>({});
  const [cooldown, setCooldown] = useState(0);
  const { toast } = useToast();
  const isSubmitting = useRef(false);

   useEffect(() => {
    if (cooldown > 0) {
      const timer = setTimeout(() => setCooldown(cooldown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [cooldown]);

  const steps = [
    { title: "Which stream are you studying in?", key: "stream", options: streams },
    { title: "And your branch/specialization?", key: "branch" },
    { title: "What year are you in?", key: "yearOfStudy" },
    { title: "What is your ultimate career goal?", key: "careerGoal" },
    { title: "What is your expected salary range?", key: "salaryExpectation", options: salaryRanges },
    { title: "What skills do you want to test?", key: "skills" },
  ];

  const currentStepData = steps[step];

  const handleSelect = (key: string, value: any) => {
    const newFormData: SkillFitFormData = { ...formData, [key]: value };

    if (key === 'stream') {
        newFormData.branch = undefined;
        newFormData.yearOfStudy = undefined;
        newFormData.careerGoal = undefined;
        newFormData.skills = undefined;
    }
    if (key === 'branch') {
        newFormData.careerGoal = undefined;
        newFormData.skills = undefined;
    }
    if (key === 'careerGoal') {
        newFormData.skills = undefined;
    }
    
    setFormData(newFormData);

    if (step < steps.length - 1) {
        setStep(step + 1);
    }
  };
  
  const handleSkillSelect = (skill: string) => {
    const currentSkills = formData.skills || [];
    const newSkills = currentSkills.includes(skill)
      ? currentSkills.filter(s => s !== skill)
      : [...currentSkills, skill];
    setFormData(prev => ({ ...prev, skills: newSkills }));
  };

  const prevStep = () => {
    setStep(Math.max(0, step - 1));
  };


  const handleStartTest = async () => {
    if (!formData.skills || formData.skills.length < 1) {
      toast({ title: "Please select at least one skill.", variant: "destructive" });
      return;
    }
    if (!formData.salaryExpectation || !formData.careerGoal || !formData.yearOfStudy) {
        toast({ title: "Please complete all previous steps.", variant: "destructive" });
        return;
    }
    if (isSubmitting.current || cooldown > 0) return;

    onLoading();
    isSubmitting.current = true;

    const input: GenerateSkillTestInput = {
      skills: formData.skills,
      salaryExpectation: formData.salaryExpectation,
      careerGoal: formData.careerGoal,
      yearOfStudy: formData.yearOfStudy
    }

    const { data, error } = await generateSkillTestAction(input);
    
    isSubmitting.current = false;

    if (error || !data) {
        let description = "Something went wrong while generating your test. Please try again.";
        if (error?.includes("429") || error?.toLowerCase().includes("rate limit") || error?.toLowerCase().includes("too many requests")) {
          description = "You've made too many requests. Please wait a minute before trying again.";
          setCooldown(60);
        } else if (error?.includes("503") || error?.toLowerCase().includes("overloaded")) {
          description = "The AI model is currently overloaded. Please wait a moment and try again.";
        }
        toast({
            title: "Test Generation Failed",
            description,
            variant: "destructive"
        });
        onTestStart(input, null);
        return;
    }

    onTestStart(input, data);
  };
  
  const renderStepContent = () => {
    switch (currentStepData.key) {
        case 'stream':
            return <StepSelection options={streams} onSelect={(opt) => handleSelect('stream', opt)} />;
        case 'branch':
            const branchOptions = formData.stream ? branches[formData.stream] : [];
            return <StepSelection options={branchOptions} onSelect={(opt) => handleSelect('branch', opt)} />;
        case 'yearOfStudy':
            const yearOptions = formData.stream ? yearsOfStudy[formData.stream] : [];
            return <StepSelection options={yearOptions} onSelect={(opt) => handleSelect('yearOfStudy', opt)} />;
        case 'careerGoal':
            const goalOptions = (formData.stream && formData.branch) ? careerGoals[formData.stream]?.[formData.branch as keyof typeof careerGoals[Stream]] || [] : [];
            return <StepSelection options={goalOptions} onSelect={(opt) => handleSelect('careerGoal', opt)} />;
        case 'salaryExpectation':
            return <StepSelection options={salaryRanges} onSelect={(opt) => handleSelect('salaryExpectation', opt)} />;
        case 'skills':
            const skillOptions = formData.careerGoal ? relevantSkillsByGoal[formData.careerGoal] || [] : [];
            const isButtonDisabled = cooldown > 0 || !formData.skills || formData.skills.length < 1;
            const getButtonText = () => {
                if (cooldown > 0) return `Try again in ${cooldown}s`;
                return <>Generate My Test <Sparkles className="ml-2 h-5 w-5" /></>;
            };
            return (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full">
                  <h2 className="font-headline text-3xl mb-6 text-center">{currentStepData.title}</h2>
                  <p className="text-center text-muted-foreground mb-4">We've suggested some skills based on your career goal. Select one or more to test.</p>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-3xl mx-auto">
                      {skillOptions.map(skill => (
                      <SelectionCard
                          key={skill}
                          label={skill}
                          isSelected={formData.skills?.includes(skill) ?? false}
                          onClick={() => handleSkillSelect(skill)}
                      />
                      ))}
                  </div>
                   <div className="text-center pt-8">
                      <Button size="lg" disabled={isButtonDisabled} onClick={handleStartTest}>
                          {getButtonText()}
                      </Button>
                  </div>
              </motion.div>
          );
        default:
            return null;
    }
  };

  const StepSelection = ({ options, onSelect }: { options: readonly string[], onSelect: (val: string) => void }) => (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full">
        <h2 className="font-headline text-3xl mb-6 text-center">{currentStepData.title}</h2>
        <div className="grid grid-cols-2 md:grid-cols-2 gap-4 max-w-lg mx-auto">
        {options.map((opt) => (
            <SelectionCard
            key={opt}
            label={opt}
            isSelected={(formData as any)[currentStepData.key] === opt}
            onClick={() => onSelect(opt)}
            />
        ))}
        </div>
    </motion.div>
  );


  return (
    <div className="space-y-8">
       <PageHeader
        title="AI SkillFit Test"
        description="First, answer a few questions so we can generate a personalized assessment for you."
      />

       <div className="flex items-center gap-4">
          {step > 0 && (
              <Button variant="ghost" size="icon" onClick={prevStep}>
                  <ArrowLeft />
              </Button>
          )}
          <Progress value={((step) / (steps.length - 1)) * 100} className="w-full h-2" />
      </div>

       <div className="p-6 bg-transparent rounded-lg min-h-[400px] flex items-center justify-center">
        <AnimatePresence mode="wait">
            <motion.div
                key={step}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
                className="w-full"
            >
                {renderStepContent()}
            </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
