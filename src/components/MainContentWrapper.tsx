"use client";

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface MainContentWrapperProps {
  children: React.ReactNode;
}

export function MainContentWrapper({ children }: MainContentWrapperProps) {
  const [announcementVisible, setAnnouncementVisible] = useState(true);

  useEffect(() => {
    // Reset announcement visibility on page refresh
    try {
      sessionStorage.removeItem('announcementDismissed');
      setAnnouncementVisible(true);
    } catch (error) {
      console.error("Error managing sessionStorage:", error);
    }

    // Listen for announcement dismissal
    const handleAnnouncementDismissed = () => {
      setAnnouncementVisible(false);
    };

    window.addEventListener("announcementDismissed", handleAnnouncementDismissed);
    
    return () => {
      window.removeEventListener("announcementDismissed", handleAnnouncementDismissed);
    };
  }, []);

  return (
    <main 
      className={cn(
        "w-full flex-grow transition-all duration-300", 
        announcementVisible ? "pt-32" : "pt-20"
      )}
    >
      {children}
    </main>
  );
} 