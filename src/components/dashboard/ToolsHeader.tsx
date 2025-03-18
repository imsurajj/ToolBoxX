"use client";

import { useState, useEffect } from "react";
import { Search, Tag } from "lucide-react";
import { cn } from "@/lib/utils";

type ToolTag = "convert" | "compress" | "batch" | "all";

interface ToolsHeaderProps {
  title: string;
  description: string;
  searchQuery?: string;
  activeCategory?: ToolTag;
  onSearch?: (query: string) => void;
  onCategoryChange?: (category: ToolTag) => void;
}

export function ToolsHeader({ 
  title, 
  description, 
  searchQuery = "", 
  activeCategory = "all",
  onSearch,
  onCategoryChange
}: ToolsHeaderProps) {
  const [localSearchQuery, setLocalSearchQuery] = useState(searchQuery);
  const [localActiveTag, setLocalActiveTag] = useState<ToolTag>(activeCategory);
  const [isVisible, setIsVisible] = useState(false);

  // Update local state when props change
  useEffect(() => {
    setLocalSearchQuery(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    setLocalActiveTag(activeCategory);
  }, [activeCategory]);

  // Add animation on mount
  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Handle search input changes
  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const query = e.target.value;
    setLocalSearchQuery(query);
    if (onSearch) {
      onSearch(query);
    }
  };

  // Handle tag selection
  const handleTagClick = (tag: ToolTag) => {
    setLocalActiveTag(tag);
    if (onCategoryChange) {
      onCategoryChange(tag);
    }
  };

  const tags: { id: ToolTag; label: string }[] = [
    { id: "all", label: "All Tools" },
    { id: "convert", label: "Convert" },
    { id: "compress", label: "Compress" },
    { id: "batch", label: "Batch" },
  ];

  return (
    <div className="mb-10 space-y-8">
      <div 
        className={cn(
          "text-center transition-all duration-700",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-8"
        )}
      >
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">{title}</h1>
        <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">{description}</p>
        <div className="mt-6 flex justify-center">
          <div 
            className={cn(
              "h-1 bg-primary rounded-full transition-all duration-1000 ease-out",
              isVisible ? "w-20" : "w-0"
            )}
          ></div>
        </div>
      </div>

      <div 
        className={cn(
          "max-w-2xl mx-auto transition-all duration-700 delay-300",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        )}
      >
        <div className="relative">
          <Search className={cn(
            "absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground transition-all duration-300",
            localSearchQuery ? "text-primary" : "text-muted-foreground"
          )} />
          <input
            type="text"
            placeholder="Search tools..."
            className="w-full rounded-md border border-input bg-background pl-10 pr-4 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all duration-300"
            value={localSearchQuery}
            onChange={handleSearchChange}
          />
        </div>
        
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          <p className="w-full text-center text-sm text-muted-foreground mb-2">Filter by category:</p>
          {tags.map((tag, index) => (
            <button
              key={tag.id}
              onClick={() => handleTagClick(tag.id)}
              className={cn(
                "inline-flex items-center rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-300",
                localActiveTag === tag.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              )}
              style={{ 
                transitionDelay: `${index * 100 + 500}ms`,
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(20px)'
              }}
            >
              {tag.id !== "all" && (
                <Tag className={cn(
                  "mr-1.5 h-3.5 w-3.5 transition-transform duration-300",
                  localActiveTag === tag.id && "animate-pulse"
                )} />
              )}
              {tag.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
} 