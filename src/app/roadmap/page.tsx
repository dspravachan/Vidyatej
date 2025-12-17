'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { generateRoadmapAction } from '@/lib/actions';
import { Sparkles, Bot, User, Clipboard, Check } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import type { Roadmap } from '@/lib/types';
import Link from 'next/link';

const formSchema = z.object({
  branch: z.string().min(1, 'Branch is required.'),
  careerGoal: z.string().min(1, 'Career goal is required.'),
  skillLevel: z.enum(['Beginner', 'Intermediate', 'Advanced']),
});

type RoadmapFormValues = z.infer<typeof formSchema>;

export default function RoadmapGenerator() {
  const [roadmap, setRoadmap] = useState<Roadmap | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<RoadmapFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      branch: '',
      careerGoal: '',
      skillLevel: 'Beginner',
    },
  });

  const onSubmit = async (values: RoadmapFormValues) => {
    setIsLoading(true);
    setRoadmap(null);
    const { data, error } = await generateRoadmapAction(values);
    setIsLoading(false);
    if (error) {
      toast({
        variant: 'destructive',
        title: 'Error generating roadmap',
        description: error,
      });
    } else {
      setRoadmap(data || null);
    }
  };

  return (
    <>
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 py-3 bg-opacity-50 bg-bg-dark/80 backdrop-blur-sm">
        <Link href="/" className="logo flex items-center gap-2">
            <Sparkles className="w-8 h-8 text-indigo-500" />
            VidyaTej
        </Link>
        <nav>
            <Link href="/#features" className="text-sm font-medium text-text-secondary hover:text-text-primary">
                Features
            </Link>
        </nav>
    </header>
    <main className="container mx-auto px-4 py-24 max-w-4xl">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl bg-gradient-to-r from-primary to-accent text-transparent bg-clip-text">
          Personalized Career Roadmap Generator
        </h1>
        <p className="mt-4 text-lg text-text-secondary">
          Enter your details below, and our AI will create a step-by-step guide
          to help you achieve your career aspirations.
        </p>
      </div>

      <div className="card p-8">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <FormField
                control={form.control}
                name="branch"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Branch/Stream</FormLabel>
                    <Input placeholder="e.g., Computer Science, MBA" {...field} />
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="careerGoal"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Your Career Goal</FormLabel>
                    <Input placeholder="e.g., Full Stack Developer, Data Analyst" {...field} />
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <FormField
              control={form.control}
              name="skillLevel"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Current Skill Level</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your skill level" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="Beginner">Beginner</SelectItem>
                      <SelectItem value="Intermediate">Intermediate</SelectItem>
                      <SelectItem value="Advanced">Advanced</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading} className="w-full btn-primary !mt-10">
              {isLoading ? 'Generating Your Roadmap...' : 'Generate Roadmap'}
            </Button>
          </form>
        </Form>
      </div>

      {isLoading && <LoadingPencil />}

      {roadmap && <RoadmapDisplay roadmap={roadmap} />}
    </main>
    </>
  );
}

const LoadingPencil = () => (
    <div className="mt-12 text-center">
        <svg className="pencil" viewBox="0 0 200 200" width="200px" height="200px" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <clipPath id="pencil-eraser">
                    <rect height="30" width="30" ry="5" rx="5"></rect>
                </clipPath>
            </defs>
            <circle className="pencil__stroke" r="70" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="439.82 439.82" stroke-dashoffset="439.82" stroke-linecap="round" transform="rotate(-113,100,100)"></circle>
            <g className="pencil__rotate" transform="translate(100,100)">
                <g fill="none">
                    <circle className="pencil__body1" r="64" stroke="hsl(223, 90%, 60%)" stroke-width="30" stroke-dasharray="402.12 402.12" stroke-dashoffset="402" transform="rotate(-90)"></circle>
                    <circle className="pencil__body2" r="74" stroke="hsl(223, 90%, 80%)" stroke-width="10" stroke-dasharray="464.96 464.96" stroke-dashoffset="465" transform="rotate(-90)"></circle>
                    <circle className="pencil__body3" r="54" stroke="hsl(223, 90%, 40%)" stroke-width="10" stroke-dasharray="339.29 339.29" stroke-dashoffset="339" transform="rotate(-90)"></circle>
                </g>
                <g className="pencil__eraser" transform="rotate(-90) translate(49,0)">
                    <g className="pencil__eraser-skew">
                        <rect height="30" width="30" ry="5" rx="5" fill="hsl(23, 90%, 70%)"></rect>
                        <rect clip-path="url(#pencil-eraser)" height="30" width="5" fill="hsl(23, 90%, 60%)"></rect>
                        <rect height="20" width="30" fill="hsl(223, 10%, 90%)"></rect>
                        <rect height="20" width="15" fill="hsl(223, 10%, 70%)"></rect>
                        <rect height="20" width="5" fill="hsl(223, 10%, 80%)"></rect>
                        <rect height="2" width="30" y="6" fill="hsla(223, 10%, 10%, 0.2)"></rect>
                        <rect height="2" width="30" y="13" fill="hsla(223, 10%, 10%, 0.2)"></rect>
                    </g>
                </g>
                <g className="pencil__point" transform="rotate(-90) translate(49,-30)">
                    <polygon points="15 0, 30 30, 0 30" fill="hsl(33, 90%, 70%)"></polygon>
                    <polygon points="15 0, 6 30, 0 30" fill="hsl(33, 90%, 50%)"></polygon>
                    <polygon points="15 0, 30 30, 24 30" fill="hsl(223, 10%, 10%)"></polygon>
                </g>
            </g>
        </svg>
        <p className="text-lg text-text-secondary mt-4">Crafting your personalized roadmap...</p>
    </div>
);

const RoadmapDisplay = ({ roadmap }: { roadmap: Roadmap }) => {
  const { toast } = useToast();

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: `${type} Copied!`,
      description: `The ${type.toLowerCase()} has been copied to your clipboard.`,
    });
  };

  return (
    <div className="mt-12">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold">Your Personalized Roadmap</h2>
        <p className="text-text-secondary">
          For a <strong>{roadmap.branch}</strong> student aiming to become a{' '}
          <strong>{roadmap.careerGoal}</strong>
        </p>
        <p className="text-sm text-text-secondary/80 mt-2">
          Total Estimated Duration: <strong>{roadmap.totalDuration}</strong>
        </p>
      </div>

      <Accordion type="single" collapsible defaultValue="item-0" className="w-full">
        {roadmap.phases.map((phase, index) => (
          <AccordionItem value={`item-${index}`} key={index} className="bg-bg-card border-border rounded-lg mb-4">
            <AccordionTrigger className="text-lg font-semibold px-6 py-4 hover:no-underline">
              <div className="flex items-center gap-4">
                <div className="bg-primary/20 text-primary p-2 rounded-full h-10 w-10 flex items-center justify-center">
                  {index + 1}
                </div>
                <div>
                  {phase.phase}
                  <span className="text-sm font-normal text-text-secondary ml-2">({phase.duration})</span>
                </div>
              </div>
            </AccordionTrigger>
            <AccordionContent className="px-6 pb-6">
              <div className="space-y-6">
                <RoadmapSection title="Skills to Learn" items={phase.skills} onCopy={() => copyToClipboard(phase.skills.join('\n'), 'Skills')} />
                <RoadmapSection title="Tools & Technologies" items={phase.tools} onCopy={() => copyToClipboard(phase.tools.join('\n'), 'Tools')} />
                <RoadmapSection title="Practical Projects" items={phase.projects} onCopy={() => copyToClipboard(phase.projects.join('\n'), 'Projects')} />
                <div>
                  <h4 className="font-semibold mb-2 flex items-center"><Bot size={16} className="mr-2" />Phase Outcome</h4>
                  <p className="text-text-secondary">{phase.outcome}</p>
                </div>
              </div>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
};


const RoadmapSection = ({ title, items, onCopy }: { title: string; items: string[]; onCopy: () => void }) => {
  if (!items || items.length === 0) return null;
  
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    onCopy();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-2">
        <h4 className="font-semibold flex items-center"><User size={16} className="mr-2" />{title}</h4>
        <Button variant="ghost" size="sm" onClick={handleCopy}>
          {copied ? <Check size={16} className="mr-2 text-green-500" /> : <Clipboard size={16} className="mr-2" />}
          {copied ? 'Copied' : 'Copy'}
        </Button>
      </div>
      <ul className="list-disc list-inside space-y-1 text-text-secondary">
        {items.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  );
};
