"use client";

import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { 
  FileText, 
  Image, 
  FileUp, 
  Cloud, 
  ThumbsUp,
  ThumbsDown,
  Rocket,
  Settings,
  Layers
} from "lucide-react";
import React from "react";

type Status = "Launched" | "In Progress" | "Upcoming";

interface Feature {
  title: string;
  description: string;
  status: Status;
  upvotes: number;
  downvotes: number;
  icon: React.ElementType;
}

// Helper function to sort features by status priority
const getStatusPriority = (status: Status): number => {
  switch (status) {
    case "In Progress": return 1;
    case "Upcoming": return 2;
    case "Launched": return 3;
    default: return 4;
  }
};

const initialFeatures = [
  {
    title: "PDF to Image Conversion",
    description: "Convert PDF files to high-quality images (PNG, JPG)",
    status: "Launched" as Status,
    upvotes: 0,
    downvotes: 0,
    icon: FileText
  },
  {
    title: "Image to PDF Conversion",
    description: "Convert images to PDF with custom page settings",
    status: "Launched" as Status,
    upvotes: 0,
    downvotes: 0,
    icon: Image
  },
  {
    title: "Audio Format Conversion",
    description: "Convert between MP3, WAV, AAC, and other audio formats",
    status: "In Progress" as Status,
    upvotes: 0,
    downvotes: 0,
    icon: FileUp
  },
  {
    title: "Video Format Conversion",
    description: "Convert videos to MP4, AVI, MKV with quality settings",
    status: "In Progress" as Status,
    upvotes: 0,
    downvotes: 0,
    icon: FileUp
  },
  {
    title: "OCR Text Extraction",
    description: "Extract text from images and scanned documents",
    status: "In Progress" as Status,
    upvotes: 0,
    downvotes: 0,
    icon: Image
  },
  {
    title: "PDF Text Editing",
    description: "Edit text directly in PDF documents",
    status: "Upcoming" as Status,
    upvotes: 0,
    downvotes: 0,
    icon: FileText
  },
  {
    title: "PDF Page Management",
    description: "Merge, split, and rearrange PDF pages",
    status: "Upcoming" as Status,
    upvotes: 0,
    downvotes: 0,
    icon: FileText
  },
  {
    title: "Google Drive Integration",
    description: "Import and export files directly from Google Drive",
    status: "Upcoming" as Status,
    upvotes: 0,
    downvotes: 0,
    icon: Cloud
  },
  {
    title: "Dropbox Integration",
    description: "Import and export files directly from Dropbox",
    status: "Upcoming" as Status,
    upvotes: 0,
    downvotes: 0,
    icon: Cloud
  }
].sort((a, b) => getStatusPriority(a.status) - getStatusPriority(b.status));

export default function RoadmapPage() {
  const [selectedStatus, setSelectedStatus] = useState<Status | "All">("All");
  const [features, setFeatures] = useState<Feature[]>(initialFeatures);
  const [userVotes, setUserVotes] = useState<Record<string, 'up' | 'down' | null>>({});

  // Load saved votes from localStorage
  useEffect(() => {
    const savedFeatures = localStorage.getItem('roadmapFeatures');
    const savedUserVotes = localStorage.getItem('userVotes');
    
    if (savedFeatures) {
      const parsedFeatures = JSON.parse(savedFeatures);
      setFeatures(parsedFeatures.map((feature: Omit<Feature, 'icon'>) => ({
        ...feature,
        icon: initialFeatures.find(f => f.title === feature.title)?.icon
      })));
    }
    
    if (savedUserVotes) {
      setUserVotes(JSON.parse(savedUserVotes));
    }
  }, []);

  // Save votes to localStorage
  const saveVotes = (newFeatures: Feature[], newUserVotes: Record<string, 'up' | 'down' | null>) => {
    const featuresForStorage = newFeatures.map(feature => ({
      ...feature,
      icon: undefined // Don't store icon in localStorage
    }));
    localStorage.setItem('roadmapFeatures', JSON.stringify(featuresForStorage));
    localStorage.setItem('userVotes', JSON.stringify(newUserVotes));
  };

  const handleVote = (featureTitle: string, voteType: 'up' | 'down') => {
    const currentVote = userVotes[featureTitle];
    
    setFeatures(prev => {
      const newFeatures = prev.map(feature => {
        if (feature.title === featureTitle) {
          // Remove previous vote if exists
          const updatedFeature = { ...feature };
          if (currentVote === 'up') updatedFeature.upvotes--;
          if (currentVote === 'down') updatedFeature.downvotes--;
          
          // Add new vote if different from current
          if (currentVote !== voteType) {
            if (voteType === 'up') updatedFeature.upvotes++;
            if (voteType === 'down') updatedFeature.downvotes++;
          }
          
          return updatedFeature;
        }
        return feature;
      });
      
      const newUserVotes = {
        ...userVotes,
        [featureTitle]: currentVote === voteType ? null : voteType
      };
      
      saveVotes(newFeatures, newUserVotes);
      setUserVotes(newUserVotes);
      
      return newFeatures;
    });
  };

  const filteredFeatures = features
    .sort((a, b) => getStatusPriority(a.status) - getStatusPriority(b.status))
    .filter(feature => {
      if (selectedStatus !== "All" && feature.status !== selectedStatus) return false;
      return true;
    });

  const getStatusColor = (status: Status) => {
    switch (status) {
      case "Launched":
        return "bg-green-500/10 text-green-500 border-green-500/20";
      case "In Progress":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
      case "Upcoming":
        return "bg-blue-500/10 text-blue-500 border-blue-500/20";
    }
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15
      }
    }
  };

  return (
    <div className="min-h-screen bg-background py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-3xl md:text-6xl font-bold tracking-tight text-foreground mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/60">
            Feature Roadmap
          </h1>
          <p className="text-sm md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Vote on upcoming features and track our progress. Your feedback helps us prioritize what to build next.
          </p>
        </motion.div>

        {/* Simple Status Filter */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <div className="flex flex-wrap gap-3 justify-center">
            {["All", "In Progress", "Upcoming", "Launched"].map((status) => (
              <Button
                key={status}
                variant="outline"
                size="sm"
                onClick={() => setSelectedStatus(status as Status | "All")}
                className={cn(
                  "transition-all text-base px-6 py-2 h-auto",
                  selectedStatus === status
                    ? "bg-primary text-primary-foreground scale-105"
                    : "hover:bg-primary/10 hover:scale-105"
                )}
              >
                {status}
              </Button>
            ))}
          </div>
        </motion.div>

        {/* Feature Grid */}
        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={item}
              whileHover={{ scale: 1.02 }}
              className="bg-card rounded-xl border border-border p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-2 bg-primary/10 rounded-lg"
                  >
                    {React.createElement(feature.icon, { className: "h-6 w-6 text-primary" })}
                  </motion.div>
                  <div>
                    <h3 className="font-semibold text-foreground">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between mt-4">
                <Badge variant="outline" className={cn("", getStatusColor(feature.status))}>
                  {feature.status === "Launched" && <Rocket className="mr-1 h-3 w-3" />}
                  {feature.status === "In Progress" && <Settings className="mr-1 h-3 w-3 animate-spin" />}
                  {feature.status === "Upcoming" && <Layers className="mr-1 h-3 w-3" />}
                  {feature.status}
                </Badge>

                <div className="flex items-center space-x-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleVote(feature.title, 'up')}
                    className={cn(
                      "hover:bg-primary/10 hover:scale-110 transition-transform",
                      userVotes[feature.title] === 'up' 
                        ? "text-primary" 
                        : "text-muted-foreground"
                    )}
                  >
                    <ThumbsUp className="h-4 w-4 mr-1" />
                    <span>{feature.upvotes}</span>
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleVote(feature.title, 'down')}
                    className={cn(
                      "hover:bg-primary/10 hover:scale-110 transition-transform",
                      userVotes[feature.title] === 'down'
                        ? "text-primary"
                        : "text-muted-foreground"
                    )}
                  >
                    <ThumbsDown className="h-4 w-4 mr-1" />
                    <span>{feature.downvotes}</span>
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
} 