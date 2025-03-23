"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const Hero = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const [announcementBarVisible, setAnnouncementBarVisible] = useState(true);

  useEffect(() => {
    // Check for announcement bar visibility
    const checkAnnouncementBar = () => {
      try {
        const isDismissed = sessionStorage.getItem('announcementDismissed');
        setAnnouncementBarVisible(!isDismissed);
      } catch (error) {
        console.error("Error checking sessionStorage:", error);
      }
    };

    // Run initially
    checkAnnouncementBar();

    // Listen for announcement dismissal
    const handleAnnouncementDismissed = () => {
      setAnnouncementBarVisible(false);
    };
    
    window.addEventListener("announcementDismissed", handleAnnouncementDismissed);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in");
          }
        });
      },
      { threshold: 0.1 }
    );

    if (heroRef.current) {
      observer.observe(heroRef.current);
    }

    return () => {
      observer.disconnect();
      window.removeEventListener("announcementDismissed", handleAnnouncementDismissed);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className={`relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden ${announcementBarVisible ? 'pt-28' : 'pt-24'} pb-20`}
    >
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5" />

      {/* Content */}
      <div className="relative max-w-7xl mx-auto text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-6 opacity-0 animate-fade-in">
          Manage Your Files
          <span className="text-primary block mt-2">With Ease</span>
        </h1>
        <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 opacity-0 animate-fade-in [animation-delay:200ms]">
          A modern, intuitive file management solution that helps you organize,
          share, and collaborate on your files seamlessly.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center opacity-0 animate-fade-in [animation-delay:400ms]">
          <Link
            href="/dashboard"
            className="group bg-primary text-primary-foreground px-8 py-3 rounded-full hover:bg-primary/90 transition-all duration-300 flex items-center gap-2"
          >
            Go to Dashboard
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="#features"
            className="px-8 py-3 rounded-full border border-primary/20 hover:bg-primary/5 transition-all duration-300"
          >
            Learn More
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-8 opacity-0 animate-fade-in [animation-delay:600ms]">
          <div>
            <div className="text-3xl font-bold text-primary">10M+</div>
            <div className="text-muted-foreground">Active Users</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary">1B+</div>
            <div className="text-muted-foreground">Files Managed</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary">99.9%</div>
            <div className="text-muted-foreground">Uptime</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-primary">24/7</div>
            <div className="text-muted-foreground">Support</div>
          </div>
        </div>

        {/* Feature Preview */}
        <div className="mt-16 relative opacity-0 animate-fade-in [animation-delay:800ms]">
          <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent z-10" />
          <div className="relative rounded-2xl overflow-hidden shadow-2xl">
            <Image
              src="/dashboard-preview.png"
              alt="Dashboard Preview"
              width={1200}
              height={600}
              className="w-full"
              priority
            />
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 animate-fade-in [animation-delay:1000ms]">
        <div className="w-6 h-10 border-2 border-primary/20 rounded-full p-1">
          <div className="w-1.5 h-1.5 bg-primary rounded-full mx-auto animate-bounce" />
        </div>
      </div>
    </section>
  );
};

export default Hero; 