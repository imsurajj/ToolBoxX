"use client";

import Link from "next/link";
import { FolderOpen, Folder } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

interface LogoProps {
  showText?: boolean;
  className?: string;
}

export function Logo({ showText = true, className }: LogoProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  
  useEffect(() => {
    // Add initial load animation
    setIsLoaded(true);
  }, []);
  
  return (
    <Link 
      href="/" 
      className={cn(
        "flex items-center gap-2 group transition-all duration-300",
        isLoaded ? "opacity-100" : "opacity-0 translate-y-2",
        className
      )}
      style={{ 
        transitionProperty: "opacity, transform",
        transitionDuration: "0.5s",
        transitionTimingFunction: "cubic-bezier(0.2, 0.8, 0.2, 1)"
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative w-6 h-6 transition-all duration-300 group-hover:scale-110 group-hover:rotate-[5deg]">
        {isHovered ? (
          <FolderOpen className="h-6 w-6 text-primary absolute top-0 left-0 transition-all duration-300 animate-pulse" />
        ) : (
          <Folder className="h-6 w-6 text-primary absolute top-0 left-0 transition-all duration-300" />
        )}
      </div>
      {showText && (
        <span className="font-bold text-lg transition-all duration-300 group-hover:text-primary group-hover:tracking-wide">
          FileManager
        </span>
      )}
    </Link>
  );
} 