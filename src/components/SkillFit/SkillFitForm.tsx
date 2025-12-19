
'use client';

import { useState } from "react";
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
  salaryRanges,
  type Stream,
} from "@/lib/constants";
import { generateSkillTestAction } from "@/lib/actions";
import type { GenerateSkillTestOutput, GenerateSkillTestInput } from "@/lib/types";
import { cn } from "@/lib/utils";
import PageHeader from "../shared/PageHeader";

// Simplified career goals for selection
const careerGoalOptions = [
    "Full Stack Developer", "AI/ML Engineer", "Data Scientist", 
    "Cybersecurity Analyst", "Cloud Engineer", "Embedded Systems Engineer", 
    "Robotics Engineer", "Financial Analyst", "Marketing Manager", "Data Analyst"
];

// Simplified skill suggestions
const allSkills = [
    'JavaScript', 'Python', 'Java', 'C++', 'React', 'Node.js', 'SQL',
    'NoSQL', 'Cloud (AWS/GCP/Azure)', 'Data Structures & Algorithms',
    'Machine Learning', 'Communication', 'Problem-Solving'
];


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
  onTestStart: (inputs: GenerateSkillTestInput, testData: GenerateSkillTestOutput) => void;
  onLoading: () => void;
}

export default function SkillFitForm({
  onTestStart,
  onLoading,
}: SkillFitFormProps) {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState<Partial<GenerateSkillTestInput>>({});
  const { toast } = useToast();

  const steps = [
    { title: "What skills do you want to test?", key: "skills" },
    { title: "What is your expected salary range?", key: "salaryExpectation", options: salaryRanges },
  ];

  const currentStep = steps[step];

  const handleSelect = (key: keyof GenerateSkillTestInput, value: any) => {
    const newFormData = { ...formData, [key]: value };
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
    if (!formData.skills || formData.skills.length < 2) {
      toast({ title: "Please select at least two skills.", variant: "destructive" });
      return;
    }
    if (!formData.salaryExpectation) {
        toast({ title: "Please select a salary expectation.", variant: "destructive" });
        return;
    }
    onLoading();

    const input: GenerateSkillTestInput = {
      skills: formData.skills,
      salaryExpectation: formData.salaryExpectation
    }

    const { data, error } = await generateSkillTestAction(input);
    
    if (error || !data) {
        toast({
            title: "Test Generation Failed",
            description: error || "Something went wrong while creating your test. Please try again.",
            variant: "destructive"
        });
        onTestStart(input, null as any); // Or handle error state appropriately
        return;
    }

    onTestStart(input, data);
  };

  const renderStepContent = () => {
    switch (currentStep.key) {
        case 'skills':
            return (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full">
                    <h2 className="font-headline text-3xl mb-6 text-center">{currentStep.title}</h2>
                    <p className="text-center text-muted-foreground mb-4">Choose at least two skills to create your personalized test.</p>
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-3xl mx-auto">
                        {allSkills.map(skill => (
                        <SelectionCard
                            key={skill}
                            label={skill}
                            isSelected={formData.skills?.includes(skill) ?? false}
                            onClick={() => handleSkillSelect(skill)}
                        />
                        ))}
                    </div>
                     <div className="text-center pt-8">
                        <Button size="lg" disabled={!formData.skills || formData.skills.length < 2} onClick={() => setStep(step + 1)}>
                            Continue <ArrowLeft className="ml-2 h-5 w-5 rotate-180" />
                        </Button>
                    </div>
                </motion.div>
            );
        
        case 'salaryExpectation':
            return (
                 <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full">
                    <h2 className="font-headline text-3xl mb-6 text-center">{currentStep.title}</h2>
                    <p className="text-center text-muted-foreground mb-4">This helps us tailor the difficulty of the questions.</p>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
                      {(currentStep.options as readonly string[]).map((opt) => (
                        <SelectionCard
                           key={opt}
                           label={opt}
                           isSelected={(formData as any)[currentStep.key] === opt}
                           onClick={() => handleSelect(currentStep.key as keyof GenerateSkillTestInput, opt)}
                        />
                      ))}
                    </div>
                     <div className="text-center pt-8">
                        <Button size="lg" disabled={!formData.skills || formData.skills.length < 2 || !formData.salaryExpectation} onClick={handleStartTest}>
                            Start Test <Sparkles className="ml-2 h-5 w-5" />
                        </Button>
                    </div>
                </motion.div>
            );
    }
  };

  return (
    <div className="space-y-8">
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

       <div className="flex items-center gap-4">
          {step > 0 && (
              <Button variant="ghost" size="icon" onClick={prevStep}>
                  <ArrowLeft />
              </Button>
          )}
          <Progress value={((step + 1) / (steps.length)) * 100} className="w-full h-2" />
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

