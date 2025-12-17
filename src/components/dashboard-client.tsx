'use client';

import { useState } from 'react';
import type {
  SkillGapAnalysis,
  Roadmap,
  SkillTest,
  ResumeAnalysis,
  JobMatches,
  RoadmapRequest,
} from '@/lib/types';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  BarChart3,
  ClipboardCheck,
  FileText,
  Briefcase,
  Sparkles,
  User,
} from 'lucide-react';
import RoadmapPanel from './panels/roadmap-panel';
import SkillGapPanel from './panels/skill-gap-panel';
import SkillTestPanel from './panels/skill-test-panel';
import ResumeAnalysisPanel from './panels/resume-analysis-panel';
import JobMatchPanel from './panels/job-match-panel';
import WelcomePanel from './panels/welcome-panel';

export default function DashboardClient() {
  const [activeTab, setActiveTab] = useState('roadmap');
  const [skillGapAnalysis, setSkillGapAnalysis] = useState<SkillGapAnalysis | null>(null);
  const [roadmap, setRoadmap] = useState<Roadmap | null>(null);
  const [skillTest, setSkillTest] = useState<SkillTest | null>(null);
  const [resumeAnalysis, setResumeAnalysis] = useState<ResumeAnalysis | null>(null);
  const [jobMatches, setJobMatches] = useState<JobMatches | null>(null);

  const [roadmapRequest, setRoadmapRequest] = useState<RoadmapRequest>({
    currentSkills: '',
    careerGoals: '',
    skillGaps: '',
  });

  const handleSkillGapAnalysis = (analysis: SkillGapAnalysis, goals: string) => {
    setSkillGapAnalysis(analysis);
    setRoadmapRequest(prev => ({
      ...prev,
      currentSkills: `${analysis.strengths}`,
      skillGaps: `${analysis.weaknesses}`,
      careerGoals: goals,
    }));
    setActiveTab('roadmap');
  };

  const handleRoadmapGeneration = (newRoadmap: Roadmap) => {
    setRoadmap(newRoadmap);
  };
  
  const handleJobMatch = (matches: JobMatches) => {
    setJobMatches(matches);
    setActiveTab('job-matches');
  }

  const handleAnalysisComplete = () => {
    setActiveTab('roadmap');
  }

  return (
    <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
      <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 h-auto flex-wrap md:h-12">
        <TabsTrigger value="roadmap" className="h-12">
          <Sparkles className="mr-2" />
          AI Roadmap
        </TabsTrigger>
        <TabsTrigger value="skill-gap" className="h-12">
          <BarChart3 className="mr-2" />
          Skill Gap
        </TabsTrigger>
        <TabsTrigger value="skill-test" className="h-12">
          <ClipboardCheck className="mr-2" />
          Skill Test
        </TabsTrigger>
        <TabsTrigger value="resume-analysis" className="h-12">
          <FileText className="mr-2" />
          Resume AI
        </TabsTrigger>
        <TabsTrigger value="job-matches" className="h-12">
          <Briefcase className="mr-2" />
          Job Matches
        </TabsTrigger>
      </TabsList>
      
      <TabsContent value="roadmap" className="mt-6">
        {roadmap || skillGapAnalysis ? (
          <RoadmapPanel
            roadmap={roadmap}
            skillGapAnalysis={skillGapAnalysis}
            roadmapRequest={roadmapRequest}
            onRoadmapGenerated={handleRoadmapGeneration}
            onJobMatchGenerated={handleJobMatch}
          />
        ) : (
          <WelcomePanel onGetStarted={() => setActiveTab('skill-gap')} />
        )}
      </TabsContent>
      <TabsContent value="skill-gap" className="mt-6">
        <SkillGapPanel onAnalysisComplete={handleSkillGapAnalysis} />
      </TabsContent>
      <TabsContent value="skill-test" className="mt-6">
        <SkillTestPanel result={skillTest} setResult={setSkillTest} onAnalysisComplete={handleAnalysisComplete} />
      </TabsContent>
      <TabsContent value="resume-analysis" className="mt-6">
        <ResumeAnalysisPanel result={resumeAnalysis} setResult={setResumeAnalysis} onAnalysisComplete={handleAnalysisComplete} />
      </TabsContent>
      <TabsContent value="job-matches" className="mt-6">
        <JobMatchPanel jobMatches={jobMatches} />
      </TabsContent>
    </Tabs>
  );
}
