"use client";

import React, { useState, useEffect } from 'react';
import { X, ArrowRight, AlertCircle } from 'lucide-react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

export const AnnouncementBar = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [isInitialRender, setIsInitialRender] = useState(true);

  // Check if the announcement has been dismissed before
  useEffect(() => {
    // Clear any existing dismissal on refresh
    try {
      sessionStorage.removeItem('announcementDismissed');
    } catch (error) {
      console.error("Error accessing sessionStorage:", error);
    }
    setIsInitialRender(false);
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    try {
      sessionStorage.setItem('announcementDismissed', 'true');
      // Dispatch a custom event so navbar can respond
      const event = new CustomEvent('announcementDismissed');
      window.dispatchEvent(event);
    } catch (error) {
      console.error("Error setting sessionStorage:", error);
    }
  };

  if (!isVisible && !isInitialRender) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="bg-gradient-to-r from-primary to-primary/80 text-white fixed top-0 left-0 right-0 z-[60] h-[42px] overflow-hidden"
        >
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-[url('/noise.svg')] opacity-10"></div>
            <div className="absolute -inset-x-full top-0 bottom-0 h-full w-[200%] animate-[shimmer_2s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
          </div>
          
          <div className="container mx-auto px-4 h-full flex items-center justify-center text-center relative z-10">
            <div className="flex items-center space-x-2 text-sm font-medium">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>
                New file compression features now available!{' '}
                <Link href="/features" className="underline underline-offset-2 font-semibold inline-flex items-center">
                  Learn more <ArrowRight className="h-3 w-3 ml-0.5" />
                </Link>
              </span>
            </div>
            <button 
              onClick={handleDismiss} 
              className="ml-4 p-1 rounded-full hover:bg-white/20 transition-colors"
              aria-label="Dismiss announcement"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AnnouncementBar; 