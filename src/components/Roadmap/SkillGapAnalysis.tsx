"use client";

import { motion } from "framer-motion";
import { ArrowRight, Loader2 } from "lucide-react";
import { useRoadmap } from "@/contexts/RoadmapContext";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const levelToValue: Record<string, number> = {
  Beginner: 1,
  Intermediate: 2,
  Advanced: 3,
};

const getBarColor = (gap: number) => {
  if (gap <= 0) return "hsl(var(--primary))";
  if (gap === 1) return "hsl(48, 96%, 51%)";
  return "hsl(0, 84%, 60%)";
};

/**
 * Renders the recommended actions string as a list of React elements.
 * This avoids dangerouslySetInnerHTML and hydration mismatches.
 */
function ActionList({ text }: { text: string }) {
  // Split by newlines and handle both "- " and simple lines
  const items = text
    .split('\n')
    .map(line => line.trim())
    .filter(line => line.length > 0)
    .map(line => line.startsWith('- ') ? line.substring(2) : line);

  if (items.length === 0) return null;

  return (
    <ul className="list-disc pl-4 space-y-1">
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

export default function SkillGapAnalysis() {
  const { skillGapAnalysis, setCurrentStep, isLoading } = useRoadmap();

  const handleGenerateRoadmap = async () => {
    setCurrentStep(2);
  };
  
  if (!skillGapAnalysis) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>No Analysis Data</CardTitle>
        </CardHeader>
        <CardContent>
          <p>Skill gap analysis data is not available. Please go back and complete the form.</p>
          <Button onClick={() => setCurrentStep(0)} className="mt-4">Start Over</Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-8"
    >
      <div className="text-center">
        <h1 className="font-headline text-4xl font-extrabold">Skill Gap Analysis</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
          Here's how your skills stack up against industry benchmarks for your career goal. This helps us tailor your roadmap perfectly for you.
        </p>
      </div>

      <div className="space-y-6">
        {skillGapAnalysis.map((skill, index) => {
          const current = levelToValue[skill.currentLevel] || 0;
          const target = levelToValue[skill.targetLevel] || 0;
          const gap = target - current;

          return (
            <motion.div
              key={skill.skill}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="overflow-hidden shadow-sm">
                <CardHeader>
                  <CardTitle>{skill.skill}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                    <div className="space-y-3">
                      <div>
                        <div className="flex justify-between text-sm font-medium mb-1 text-muted-foreground">
                            <span>Your Level: <span className="font-bold text-foreground">{skill.currentLevel}</span></span>
                            <span>Target Level: <span className="font-bold text-foreground">{skill.targetLevel}</span></span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2.5 relative overflow-hidden">
                          <div
                            className="absolute left-0 top-0 h-full rounded-full border-2 border-dashed border-primary/50"
                            style={{ width: `${(target / 3) * 100}%`}}
                          ></div>
                          <motion.div
                            className="h-full rounded-full"
                            style={{ backgroundColor: getBarColor(gap) }}
                            initial={{ width: 0 }}
                            animate={{ width: `${(current / 3) * 100}%`}}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                          ></motion.div>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground pt-2">{skill.gapDescription}</p>
                    </div>
                                          
                    <div className="bg-primary/5 border border-primary/10 p-4 rounded-lg">
                      <h4 className="font-semibold mb-2 text-primary">Recommended Actions</h4>
                      <div className="text-sm text-muted-foreground">
                        <ActionList text={skill.recommendedActions} />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      <div className="text-center pt-8">
        <Button size="lg" onClick={handleGenerateRoadmap} disabled={isLoading}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating Roadmap...
            </>
          ) : (
            <>
              Generate My Personalized Roadmap
              <ArrowRight className="ml-2 h-5 w-5" />
            </>
          )}
        </Button>
      </div>
    </motion.div>
  );
}
