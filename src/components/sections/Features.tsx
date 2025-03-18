"use client";

import { useEffect, useRef } from "react";
import {
  Folder,
  Share2,
  Lock,
  Search,
  Cloud,
  Smartphone,
  Zap,
  Users,
} from "lucide-react";

const features = [
  {
    icon: Folder,
    title: "Smart Organization",
    description:
      "Automatically organize your files with intelligent categorization and tagging.",
  },
  {
    icon: Share2,
    title: "Easy Sharing",
    description:
      "Share files and folders with anyone, anywhere, with customizable permissions.",
  },
  {
    icon: Lock,
    title: "Secure Storage",
    description:
      "Enterprise-grade security with end-to-end encryption and secure file transfer.",
  },
  {
    icon: Search,
    title: "Powerful Search",
    description:
      "Find any file instantly with advanced search filters and content indexing.",
  },
  {
    icon: Cloud,
    title: "Cloud Sync",
    description:
      "Seamlessly sync your files across all your devices and cloud storage.",
  },
  {
    icon: Smartphone,
    title: "Mobile Access",
    description:
      "Access and manage your files on the go with our mobile app.",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Optimized performance for quick file operations and instant previews.",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description:
      "Work together with your team in real-time with built-in collaboration tools.",
  },
];

const Features = () => {
  const featuresRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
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

    if (featuresRef.current) {
      observer.observe(featuresRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="features"
      ref={featuresRef}
      className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/5"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 opacity-0 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            Powerful Features
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to manage your files efficiently and securely.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative bg-background p-6 rounded-xl shadow-sm hover:shadow-md transition-all duration-300 opacity-0 animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="relative">
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center opacity-0 animate-fade-in">
          <a
            href="#get-started"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full hover:bg-primary/90 transition-colors duration-300"
          >
            Start Using FileManager
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Features; 