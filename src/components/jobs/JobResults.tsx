
'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getDynamicJobRecommendationsAction } from '@/lib/actions';
import type { DynamicJobRecommendationsOutput } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '../ui/card';
import { Building, MapPin, Wallet, ExternalLink } from 'lucide-react';
import { Button } from '../ui/button';
import JobSearchError from './JobSearchError';
import JobCardSkeleton from './JobCardSkeleton';

interface JobResultsProps {
    careerGoal: string;
    resumeSummary: string;
}

export default function JobResults({ careerGoal, resumeSummary }: JobResultsProps) {
  const [recommendations, setRecommendations] = useState<DynamicJobRecommendationsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);
  const { toast } = useToast();

  useEffect(() => {
    if (cooldown > 0) {
      const timer = setTimeout(() => setCooldown(cooldown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [cooldown]);

  const fetchRecommendations = async () => {
    if (!careerGoal) {
      toast({
        title: 'Missing Information',
        description: 'Career goal is required to find job matches.',
        variant: 'destructive',
      });
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);
    const { data, error } = await getDynamicJobRecommendationsAction({
      careerGoal,
      resumeSummary: resumeSummary || undefined,
    });

    setIsLoading(false);

    if (error || !data) {
      let description = "Something went wrong while finding job matches. Please try again.";
      if (error?.includes("429")) {
        description = "You've made too many requests. Please wait a minute before trying again.";
        setCooldown(60);
      } else if (error?.includes("503")) {
        description = "The AI model is currently overloaded. Please wait a moment and try again.";
      }
      setError(description);
      toast({
        title: 'Failed to Find Jobs',
        description,
        variant: 'destructive',
      });
      return;
    }
    setRecommendations(data);
  };

  useEffect(() => {
    fetchRecommendations();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [careerGoal, resumeSummary]);

  if (isLoading) {
    return (
      <div className="space-y-6">
        {[...Array(4)].map((_, i) => <JobCardSkeleton key={i} />)}
      </div>
    );
  }

  if (error || !recommendations || recommendations.jobPostings.length === 0) {
    return <JobSearchError onRetry={fetchRecommendations} retryCooldown={cooldown} />;
  }

  return (
    <div className="space-y-6">
      {recommendations.jobPostings.map((job, index) => (
        <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
        >
          <Card className="hover:shadow-lg hover:border-primary/50 transition-all duration-300">
            <CardContent className="p-4 grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
              <div className="col-span-1">
                 <Image
                    src={job.companyLogoUrl || `https://picsum.photos/seed/${job.company}/200/150`}
                    alt={`${job.company} logo`}
                    width={200}
                    height={150}
                    className="rounded-lg object-contain w-full h-auto aspect-[4/3]"
                    data-ai-hint={`${job.company} logo`}
                    onError={(e) => {
                      e.currentTarget.src = `https://picsum.photos/seed/${job.company}/200/150`;
                    }}
                />
              </div>
              <div className="col-span-1 md:col-span-3 space-y-3">
                  <div>
                    <h3 className="font-headline text-lg font-bold">{job.title}</h3>
                    <p className="text-sm text-muted-foreground">{job.description}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1.5"><Building size={14} /> {job.company}</div>
                      <div className="flex items-center gap-1.5"><MapPin size={14} /> {job.location}</div>
                      <div className="flex items-center gap-1.5"><Wallet size={14} /> {job.salary}</div>
                  </div>
                  <div className="pt-2">
                     <Button asChild size="sm">
                        <Link href={job.applicationUrl} target="_blank" rel="noopener noreferrer">
                            Apply Now <ExternalLink size={14} className="ml-2" />
                        </Link>
                     </Button>
                  </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}
