
'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertTriangle } from 'lucide-react';

interface JobSearchErrorProps {
  onRetry: () => void;
  retryCooldown: number;
}

export default function JobSearchError({ onRetry, retryCooldown }: JobSearchErrorProps) {
  const isButtonDisabled = retryCooldown > 0;
  
  const getButtonText = () => {
    if (isButtonDisabled) return `Try again in ${retryCooldown}s`;
    return 'Try Again';
  }

  return (
    <Card className="max-w-md mx-auto text-center">
      <CardHeader>
        <AlertTriangle className="mx-auto h-12 w-12 text-destructive" />
        <CardTitle>Oops! Something went wrong.</CardTitle>
        <CardDescription>
          We couldn't find any job recommendations for you at the moment. This might be a temporary issue.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Button onClick={onRetry} disabled={isButtonDisabled}>
            {getButtonText()}
        </Button>
      </CardContent>
    </Card>
  );
}
