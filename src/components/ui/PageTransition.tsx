"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface PageTransitionProps {
  children: React.ReactNode;
}

export function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [displayChildren, setDisplayChildren] = useState(children);
  const [transitionComplete, setTransitionComplete] = useState(true);

  useEffect(() => {
    // If the pathname changes, start the transition
    if (displayChildren !== children) {
      setIsTransitioning(true);
      
      // After the exit animation, update the children
      const timeout = setTimeout(() => {
        setDisplayChildren(children);
        setTransitionComplete(false);
      }, 300); // Match this with the exit animation duration
      
      return () => clearTimeout(timeout);
    }
  }, [children, displayChildren]);

  useEffect(() => {
    // If we've updated the children, start the enter animation
    if (!transitionComplete) {
      const timeout = setTimeout(() => {
        setIsTransitioning(false);
        setTransitionComplete(true);
      }, 500); // Match this with the enter animation duration
      
      return () => clearTimeout(timeout);
    }
  }, [transitionComplete]);

  return (
    <div
      className={cn(
        "transition-all duration-500 ease-in-out will-change-transform will-change-opacity",
        isTransitioning 
          ? "opacity-0 translate-y-4 scale-98" 
          : "opacity-100 translate-y-0 scale-100"
      )}
      style={{
        transitionTimingFunction: "cubic-bezier(0.2, 0.8, 0.2, 1)"
      }}
      key={pathname}
    >
      {displayChildren}
    </div>
  );
} 