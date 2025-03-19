"use client";

import { useState } from "react";
import { 
  ThumbsUp, 
  ThumbsDown,
  Star,
  Rocket,
  Construction,
  CheckCircle2
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";

interface Feature {
  id: string;
  title: string;
  description: string;
  status: 'upcoming' | 'in-progress' | 'launched';
  upvotes: number;
  downvotes: number;
  category: string;
  hasVoted?: 'up' | 'down' | null;
}

export function FeatureRoadmapPage() {
  const [features, setFeatures] = useState<Feature[]>([
    {
      id: '1',
      title: 'Batch File Processing',
      description: 'Convert multiple files simultaneously with bulk processing capabilities',
      status: 'upcoming',
      upvotes: 156,
      downvotes: 12,
      category: 'Performance',
      hasVoted: null
    },
    {
      id: '2',
      title: 'Advanced PDF Editor',
      description: 'Edit PDF content, add annotations, and modify text directly',
      status: 'in-progress',
      upvotes: 243,
      downvotes: 18,
      category: 'Editor',
      hasVoted: null
    },
    {
      id: '3',
      title: 'Cloud Storage Integration',
      description: 'Direct import/export with Google Drive, Dropbox, and OneDrive',
      status: 'upcoming',
      upvotes: 189,
      downvotes: 15,
      category: 'Integration',
      hasVoted: null
    },
    {
      id: '4',
      title: 'OCR Text Recognition',
      description: 'Extract text from images and scanned documents',
      status: 'in-progress',
      upvotes: 278,
      downvotes: 21,
      category: 'AI Features',
      hasVoted: null
    },
    {
      id: '5',
      title: 'File Conversion API',
      description: 'RESTful API for integrating conversion features in your apps',
      status: 'upcoming',
      upvotes: 167,
      downvotes: 34,
      category: 'Developer',
      hasVoted: null
    },
    {
      id: '6',
      title: 'Basic File Conversion',
      description: 'Convert files between different formats',
      status: 'launched',
      upvotes: 342,
      downvotes: 25,
      category: 'Core',
      hasVoted: null
    }
  ]);

  const handleVote = (featureId: string, voteType: 'up' | 'down') => {
    setFeatures(prevFeatures => 
      prevFeatures.map(feature => {
        if (feature.id === featureId) {
          // If already voted, don't allow changing vote
          if (feature.hasVoted) {
            toast.error("You've already voted on this feature!");
            return feature;
          }

          return {
            ...feature,
            upvotes: voteType === 'up' ? feature.upvotes + 1 : feature.upvotes,
            downvotes: voteType === 'down' ? feature.downvotes + 1 : feature.downvotes,
            hasVoted: voteType
          };
        }
        return feature;
      })
    );

    if (features.find(f => f.id === featureId)?.hasVoted) {
      return;
    }

    toast.success(`Thanks for your ${voteType === 'up' ? 'upvote' : 'downvote'}!`);
  };

  const getStatusBadge = (status: Feature['status']) => {
    switch (status) {
      case 'upcoming':
        return (
          <Badge variant="outline" className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
            <Star className="mr-1 h-3 w-3" />
            Upcoming
          </Badge>
        );
      case 'in-progress':
        return (
          <Badge variant="outline" className="bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
            <Construction className="mr-1 h-3 w-3" />
            In Progress
          </Badge>
        );
      case 'launched':
        return (
          <Badge variant="outline" className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
            <Rocket className="mr-1 h-3 w-3" />
            Launched
          </Badge>
        );
    }
  };

  // Sort features by total votes (upvotes - downvotes)
  const sortedFeatures = [...features].sort((a, b) => 
    (b.upvotes - b.downvotes) - (a.upvotes - a.downvotes)
  );

  return (
    <div className="w-full space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Feature Roadmap</h1>
          <p className="text-muted-foreground">Vote on upcoming features and track our progress</p>
        </div>
      </div>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {sortedFeatures.map((feature) => (
          <Card key={feature.id} className="flex flex-col p-6">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <h3 className="font-semibold">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </div>
              {getStatusBadge(feature.status)}
            </div>

            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Badge variant="secondary" className="text-xs">
                  {feature.category}
                </Badge>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  className={`inline-flex items-center space-x-1 rounded-md px-2 py-1 text-sm ${
                    feature.hasVoted === 'up'
                      ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                      : 'hover:bg-muted'
                  }`}
                  onClick={() => handleVote(feature.id, 'up')}
                  disabled={feature.hasVoted !== null}
                >
                  <ThumbsUp className="h-4 w-4" />
                  <span>{feature.upvotes}</span>
                </button>
                <button
                  className={`inline-flex items-center space-x-1 rounded-md px-2 py-1 text-sm ${
                    feature.hasVoted === 'down'
                      ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300'
                      : 'hover:bg-muted'
                  }`}
                  onClick={() => handleVote(feature.id, 'down')}
                  disabled={feature.hasVoted !== null}
                >
                  <ThumbsDown className="h-4 w-4" />
                  <span>{feature.downvotes}</span>
                </button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
} 