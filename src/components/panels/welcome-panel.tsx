import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Compass, Sparkles, TrendingUp } from "lucide-react";

interface WelcomePanelProps {
    onGetStarted: () => void;
}

export default function WelcomePanel({ onGetStarted }: WelcomePanelProps) {
    return (
        <div className="relative w-full overflow-hidden rounded-lg border bg-card p-8 md:p-12">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10"></div>
            <div className="relative z-10 flex flex-col items-center text-center">
                 <div className="mb-4 flex items-center justify-center h-16 w-16 rounded-full bg-primary/20 text-primary">
                    <Compass className="h-8 w-8" />
                 </div>
                <h2 className="text-3xl md:text-4xl font-bold font-headline tracking-tight">
                    Welcome to Your AI Career Compass
                </h2>
                <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
                    Unlock your professional potential. Analyze your skills, get a personalized roadmap, and find your dream job—all powered by AI.
                </p>
                <div className="mt-8">
                    <Button size="lg" onClick={onGetStarted}>
                        <TrendingUp className="mr-2 h-5 w-5" />
                        Get Started
                    </Button>
                </div>

                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                    <div className="flex flex-col items-center text-center">
                        <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
                            <Sparkles className="h-5 w-5 text-secondary-foreground" />
                        </div>
                        <h3 className="font-semibold">Analyze Skills</h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Benchmark your skills against your career goals.
                        </p>
                    </div>
                    <div className="flex flex-col items-center text-center">
                         <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
                            <TrendingUp className="h-5 w-5 text-secondary-foreground" />
                        </div>
                        <h3 className="font-semibold">Build Roadmap</h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Get a step-by-step plan to bridge your skill gaps.
                        </p>
                    </div>
                    <div className="flex flex-col items-center text-center">
                         <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
                            <Compass className="h-5 w-5 text-secondary-foreground" />
                        </div>
                        <h3 className="font-semibold">Find Jobs</h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Discover AI-matched job opportunities.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
