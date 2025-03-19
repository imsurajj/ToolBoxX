"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import { AlertCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export default function RequestFeaturePage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [featureTitle, setFeatureTitle] = useState("");
  const [featureDescription, setFeatureDescription] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const router = useRouter();

  // Add animation on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      toast.success("Feature request submitted successfully!");
      setName("");
      setEmail("");
      setFeatureTitle("");
      setFeatureDescription("");
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  const handleBackToHome = () => {
    router.push("/");
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div 
        className={cn(
          "text-center mb-8 transition-all duration-700",
          isLoaded ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-8"
        )}
      >
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">Request a Feature</h1>
        <p className="mt-3 text-muted-foreground">
          We&apos;re always looking to improve. Have an idea for a new feature? Let us know and we&apos;ll consider adding it!
        </p>
        <div className="mt-6 flex justify-center">
          <div 
            className={cn(
              "h-1 bg-primary rounded-full transition-all duration-1000 ease-out",
              isLoaded ? "w-20" : "w-0"
            )}
          ></div>
        </div>
      </div>

      {isSubmitted ? (
        <div 
          className={cn(
            "bg-card border rounded-lg p-8 shadow-sm text-center transition-all duration-500",
            "animate-scale-in"
          )}
        >
          <div className="flex flex-col items-center justify-center space-y-4">
            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
              <svg className="h-8 w-8 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold">Thank You!</h2>
            <p className="text-muted-foreground">We&apos;ll review your suggestion and get back to you soon!</p>
            <button
              onClick={handleBackToHome}
              className="mt-4 inline-flex items-center rounded-md border border-primary bg-transparent px-4 py-2 text-sm font-medium text-primary hover:bg-primary/10 transition-colors"
            >
              Back to Home
            </button>
          </div>
        </div>
      ) : (
        <>
          <div 
            className={cn(
              "bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-md p-4 mb-6",
              "transition-all duration-700 delay-200",
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            )}
          >
            <div className="flex">
              <div className="flex-shrink-0">
                <AlertCircle className="h-5 w-5 text-amber-500" aria-hidden="true" />
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-amber-800 dark:text-amber-300">Before submitting</h3>
                <div className="mt-2 text-sm text-amber-700 dark:text-amber-400">
                  <p>Please check if the feature you&apos;re requesting already exists in our application to avoid duplicate requests.</p>
                </div>
              </div>
            </div>
          </div>

          <div 
            className={cn(
              "bg-card border rounded-lg p-6 shadow-sm",
              "transition-all duration-700 delay-300",
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            )}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="transition-all duration-500 delay-400">
                  <label htmlFor="name" className="block text-sm font-medium mb-1">
                    Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all duration-300"
                    placeholder="Your name"
                    required
                  />
                </div>
                <div className="transition-all duration-500 delay-500">
                  <label htmlFor="email" className="block text-sm font-medium mb-1">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all duration-300"
                    placeholder="your.email@example.com"
                    required
                  />
                </div>
              </div>
              
              <div className="transition-all duration-500 delay-550">
                <label htmlFor="featureTitle" className="block text-sm font-medium mb-1">
                  Feature Title
                </label>
                <input
                  id="featureTitle"
                  type="text"
                  value={featureTitle}
                  onChange={(e) => setFeatureTitle(e.target.value)}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-all duration-300"
                  placeholder="Brief title for your feature request"
                  required
                />
              </div>
              
              <div className="transition-all duration-500 delay-600">
                <label htmlFor="feature" className="block text-sm font-medium mb-1">
                  Feature Description
                </label>
                <textarea
                  id="feature"
                  value={featureDescription}
                  onChange={(e) => setFeatureDescription(e.target.value)}
                  className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring min-h-[150px] transition-all duration-300"
                  placeholder="Describe the feature you&apos;d like to see..."
                  required
                />
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className={cn(
                  "w-full inline-flex justify-center items-center rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-all duration-300",
                  "hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed",
                  "transition-all duration-500 delay-700 animate-shimmer",
                  isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                )}
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Submitting...
                  </>
                ) : (
                  "Submit Request"
                )}
              </button>
            </form>
          </div>
        </>
      )}
    </div>
  );
} 