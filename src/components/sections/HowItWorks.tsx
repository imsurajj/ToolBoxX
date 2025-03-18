"use client";

import { useEffect, useRef } from "react";
import { Upload, Folder, Share2, CheckCircle } from "lucide-react";

const steps = [
  {
    icon: Upload,
    title: "Upload Your Files",
    description:
      "Start by uploading your files through our intuitive drag-and-drop interface or traditional file picker.",
  },
  {
    icon: Folder,
    title: "Organize & Manage",
    description:
      "Use our smart organization tools to categorize, tag, and structure your files exactly how you want.",
  },
  {
    icon: Share2,
    title: "Share & Collaborate",
    description:
      "Share files with team members or clients, set permissions, and collaborate in real-time.",
  },
  {
    icon: CheckCircle,
    title: "Access Anywhere",
    description:
      "Access your files from any device, anywhere in the world, with our secure cloud storage.",
  },
];

const HowItWorks = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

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

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 opacity-0 animate-fade-in">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            How It Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get started with FileManager in four simple steps
          </p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-primary/20 hidden lg:block" />

          {/* Steps Grid */}
          <div className="space-y-12 lg:space-y-0">
            {steps.map((step, index) => (
              <div
                key={step.title}
                className={`relative flex flex-col lg:flex-row items-center gap-8 opacity-0 animate-fade-in`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                {/* Step Number */}
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-lg">
                  {index + 1}
                </div>

                {/* Step Content */}
                <div
                  className={`flex-1 text-center lg:text-left ${
                    index % 2 === 0 ? "lg:pr-12" : "lg:pl-12"
                  }`}
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-4">
                    <step.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>

                {/* Connection Dot */}
                <div className="hidden lg:block absolute left-1/2 top-6 -translate-x-1/2 w-4 h-4 rounded-full bg-primary" />
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center opacity-0 animate-fade-in">
          <a
            href="#get-started"
            className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-full hover:bg-primary/90 transition-colors duration-300"
          >
            Try It Now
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

export default HowItWorks; 