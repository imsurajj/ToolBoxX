"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";

interface LogoProps {
  showText?: boolean;
  className?: string;
}

export function Logo({ showText = true, className }: LogoProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const { } = useTheme();
  const [mounted, setMounted] = useState(false);

  // After mounting, we have access to the theme
  useEffect(() => {
    setMounted(true);
    setIsLoaded(true);
  }, []);
  
  // Prevent flash of incorrect theme before mount
  if (!mounted) {
    return (
      <div className={cn(
        "flex items-center gap-2 group",
        className
      )}>
        <div className="w-6 h-6"></div>
        {showText && <span className="font-bold text-lg">ToolBoxX</span>}
      </div>
    );
  }
  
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
        <Image 
          src="/favicon.svg" 
          alt="ToolBoxX Logo" 
          width={24} 
          height={24} 
          className={cn(
            "absolute top-0 left-0 transition-all duration-300",
            isHovered ? "scale-110" : "scale-100"
          )}
        />
      </div>
      {showText && (
        <span className="font-bold text-lg transition-all duration-300 group-hover:text-primary group-hover:tracking-wide">
          ToolBoxX
        </span>
      )}
    </Link>
  );
} 