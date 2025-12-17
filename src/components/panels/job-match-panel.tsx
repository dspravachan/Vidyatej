import type { JobMatches } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Briefcase } from 'lucide-react';

interface JobMatchPanelProps {
  jobMatches: JobMatches | null;
}

export default function JobMatchPanel({ jobMatches }: JobMatchPanelProps) {
  if (!jobMatches || jobMatches.jobPostings.length === 0) {
    return (
      <Card className="w-full">
        <CardHeader>
          <CardTitle>AI Job Matches</CardTitle>
          <CardDescription>
            Generate a personalized career roadmap to see recommended job opportunities.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col items-center justify-center text-center p-12">
            <Briefcase className="w-16 h-16 text-muted-foreground mb-4" />
          <h3 className="text-xl font-semibold">No Job Matches Found</h3>
          <p className="text-muted-foreground mt-2">
            Complete your skill gap analysis and generate a roadmap to unlock job recommendations.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>AI-Powered Job Matches</CardTitle>
        <CardDescription>
          Based on your profile, here are some job openings you might be interested in.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jobMatches.jobPostings.map((job, index) => {
            const placeholder = PlaceHolderImages[index % PlaceHolderImages.length];
            return (
              <Card key={index} className="flex flex-col">
                <div className="relative w-full h-40">
                  <Image
                    src={placeholder.imageUrl}
                    alt={placeholder.description}
                    data-ai-hint={placeholder.imageHint}
                    fill
                    className="object-cover rounded-t-lg"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-lg">{job.title}</CardTitle>
                  <CardDescription>{job.company} - {job.location}</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-sm text-muted-foreground">{job.description}</p>
                </CardContent>
                <div className="p-4 pt-0">
                  <Button asChild className="w-full">
                    <a href={job.url} target="_blank" rel="noopener noreferrer">
                      View Job
                    </a>
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
