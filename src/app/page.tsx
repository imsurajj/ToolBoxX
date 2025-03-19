"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { ToolsHeader } from "@/components/dashboard/ToolsHeader";
import { 
  FileArchive, 
  FileCog, 
  Layers,
  ArrowRight,
  Star,
  Sparkles
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

type ToolCategory = "convert" | "compress" | "batch";

interface Tool {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  href: string;
  category: ToolCategory;
}

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<ToolCategory | "all">("all");
  const [animatedCards, setAnimatedCards] = useState<Set<string>>(new Set());
  const cardsRef = useRef<HTMLDivElement>(null);

  const tools: Tool[] = [
    {
      id: "pdf-to-image",
      title: "PDF to Image",
      description: "Convert PDF documents to JPG or PNG images",
      icon: <div className="rounded-full bg-blue-100 p-3 dark:bg-blue-900"><FileCog className="h-6 w-6 text-blue-500" /></div>,
      href: "/tools/pdf-to-image",
      category: "convert"
    },
    {
      id: "image-to-pdf",
      title: "Image to PDF",
      description: "Convert images to PDF documents",
      icon: <div className="rounded-full bg-red-100 p-3 dark:bg-red-900"><FileCog className="h-6 w-6 text-red-500" /></div>,
      href: "/tools/image-to-pdf",
      category: "convert"
    },
    {
      id: "compress-files",
      title: "Compress Files",
      description: "Reduce file size while maintaining quality",
      icon: <div className="rounded-full bg-yellow-100 p-3 dark:bg-yellow-900"><FileArchive className="h-6 w-6 text-yellow-500" /></div>,
      href: "/tools/compress",
      category: "compress"
    },
    {
      id: "audio-converter",
      title: "Audio Converter",
      description: "Convert audio files to MP3 format",
      icon: <div className="rounded-full bg-green-100 p-3 dark:bg-green-900"><FileCog className="h-6 w-6 text-green-500" /></div>,
      href: "/tools/audio-converter",
      category: "convert"
    },
    {
      id: "video-converter",
      title: "Video Converter",
      description: "Convert video files to MP4 format",
      icon: <div className="rounded-full bg-purple-100 p-3 dark:bg-purple-900"><FileCog className="h-6 w-6 text-purple-500" /></div>,
      href: "/tools/video-converter",
      category: "convert"
    },
    {
      id: "batch-rename",
      title: "Batch Rename",
      description: "Rename multiple files at once with patterns",
      icon: <div className="rounded-full bg-indigo-100 p-3 dark:bg-indigo-900"><Layers className="h-6 w-6 text-indigo-500" /></div>,
      href: "/tools/batch-rename",
      category: "batch"
    },
    {
      id: "batch-resize",
      title: "Batch Resize",
      description: "Resize multiple images at once",
      icon: <div className="rounded-full bg-teal-100 p-3 dark:bg-teal-900"><Layers className="h-6 w-6 text-teal-500" /></div>,
      href: "/tools/batch-resize",
      category: "batch"
    },
    {
      id: "merge-pdfs",
      title: "Merge PDFs",
      description: "Combine multiple PDF files into one document",
      icon: <div className="rounded-full bg-orange-100 p-3 dark:bg-orange-900"><FileCog className="h-6 w-6 text-orange-500" /></div>,
      href: "/tools/merge-pdfs",
      category: "convert"
    },
    {
      id: "extract-pdf-pages",
      title: "Extract PDF Pages",
      description: "Extract specific pages from PDF documents",
      icon: <div className="rounded-full bg-cyan-100 p-3 dark:bg-cyan-900"><FileCog className="h-6 w-6 text-cyan-500" /></div>,
      href: "/tools/extract-pdf",
      category: "convert"
    }
  ];

  // Handle search query changes from ToolsHeader
  const handleSearch = (query: string) => {
    setSearchQuery(query);
  };

  // Handle category filter changes from ToolsHeader
  const handleCategoryChange = (category: "all" | ToolCategory) => {
    setActiveCategory(category);
  };

  // Filter tools based on search query and active category
  const filteredTools = tools.filter(tool => {
    const matchesSearch = 
      searchQuery === "" || 
      tool.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = 
      activeCategory === "all" || 
      tool.category === activeCategory;
    
    return matchesSearch && matchesCategory;
  });

  // Set up intersection observer for scroll animations
  useEffect(() => {
    if (!cardsRef.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('data-id');
            if (id) {
              setAnimatedCards((prev) => new Set([...prev, id]));
            }
          }
        });
      },
      {
        root: null,
        rootMargin: '0px',
        threshold: 0.1,
      }
    );

    const cardElements = cardsRef.current.querySelectorAll('.tool-card');
    cardElements.forEach((card) => observer.observe(card));

    return () => {
      cardElements.forEach((card) => observer.unobserve(card));
    };
  }, [filteredTools]);

  // Add top features
  const topFeatures = [
    "PDF to Image",
    "Image to PDF",
    "Audio Converter",
    "Video Converter",
    "Merge PDFs"
  ];

  return (
    <div>
      <ToolsHeader 
        title="File Management Tools" 
        description="Transform, optimize, and organize your files with our powerful suite of tools"
        onSearch={handleSearch}
        onCategoryChange={handleCategoryChange}
        searchQuery={searchQuery}
        activeCategory={activeCategory}
      />

      <div ref={cardsRef} className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {filteredTools.map((tool, index) => (
          <Link 
            key={tool.id}
            href={tool.href}
            data-id={tool.id}
            className={`tool-card group flex flex-col rounded-lg border bg-card p-6 shadow-sm transition-all hover:shadow-md hover:border-primary
              ${animatedCards.has(tool.id) ? 'animate-in' : 'opacity-0 translate-y-8'}
            `}
            style={{
              animationDelay: `${index * 100}ms`,
              animationDuration: '600ms',
              animationFillMode: 'forwards',
              animationTimingFunction: 'cubic-bezier(0.2, 0.8, 0.2, 1)'
            }}
          >
            <div className="mb-4">
              {tool.icon}
            </div>
            <h3 className="mb-2 text-lg font-medium group-hover:text-primary">{tool.title}</h3>
            <p className="mb-4 text-sm text-muted-foreground">{tool.description}</p>
            <div className="mt-auto flex items-center text-sm font-medium text-primary">
              <span>Use tool</span>
              <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
