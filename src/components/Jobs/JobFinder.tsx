'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import { getDynamicJobRecommendationsAction } from '@/lib/actions';
import type { DynamicJobRecommendationsOutput } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '../ui/card';
import { Building, MapPin, Wallet, ExternalLink, RefreshCw } from 'lucide-react';
import { Button } from '../ui/button';
import VidyatejLoading from '../VidyatejLoading';

export default function JobFinder() {
  const searchParams = useSearchParams();
  const [recommendations, setRecommendations] = useState<DynamicJobRecommendationsOutput | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { toast } = useToast();

  const fetchRecommendations = async () => {
    const careerGoal = searchParams.get('careerGoal');
    const resumeSummary = searchParams.get('resumeSummary');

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
    const { data, error } = await getDynamicJobRecommendationsAction({
      careerGoal,
      resumeSummary: resumeSummary || undefined,
    });

    setIsLoading(false);

    if (error || !data) {
      let description = "Something went wrong while finding job matches. Please try again.";
      if (error?.includes("429")) {
        description = "You've made too many requests. Please wait a minute before trying again.";
      } else if (error?.includes("503")) {
        description = "The AI model is currently overloaded. Please wait a moment and try again.";
      }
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
  }, [searchParams]);

  if (isLoading) {
    return <VidyatejLoading text="Finding the best job matches for you..." />;
  }

  if (!recommendations || recommendations.jobPostings.length === 0) {
    return (
        <Card className="text-center p-8">
            <h3 className="font-headline text-xl">No Job Matches Found</h3>
            <p className="text-muted-foreground mt-2">We couldn't find any job recommendations for your profile at the moment. Try adjusting your career goals.</p>
             <Button onClick={fetchRecommendations} className="mt-4">
                <RefreshCw className="mr-2 h-4 w-4" /> Try Again
            </Button>
        </Card>
    );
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
                    src={PlaceHolderImages[index % PlaceHolderImages.length].imageUrl}
                    alt={job.title}
                    width={200}
                    height={150}
                    className="rounded-lg object-cover w-full h-auto"
                    data-ai-hint={PlaceHolderImages[index % PlaceHolderImages.length].imageHint}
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
