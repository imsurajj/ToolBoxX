"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check } from "lucide-react";

const CTA = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically handle the form submission
    setIsSubmitted(true);
  };

  return (
    <section
      id="get-started"
      ref={sectionRef}
      className="py-20 px-4 sm:px-6 lg:px-8 bg-primary/5"
    >
      <div className="max-w-7xl mx-auto">
        <div className="relative">
          {/* Background Elements */}
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent rounded-3xl" />
          <div className="absolute inset-0 bg-grid-pattern opacity-5" />

          {/* Content */}
          <div className="relative py-16 px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12 opacity-0 animate-fade-in">
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                Ready to Get Started?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Join thousands of users who are already managing their files more
                efficiently with FileManager.
              </p>
            </div>

            {/* Form */}
            <div className="max-w-md mx-auto opacity-0 animate-fade-in [animation-delay:200ms]">
              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="flex-1 px-4 py-3 rounded-full border border-primary/20 bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                    />
                    <button
                      type="submit"
                      className="px-8 py-3 rounded-full bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-300 flex items-center justify-center gap-2"
                    >
                      Get Started
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </form>
              ) : (
                <div className="bg-background/50 backdrop-blur-sm rounded-full p-4 flex items-center justify-center gap-2 text-primary">
                  <Check className="w-5 h-5" />
                  <span>Thank you for your interest! We will be in touch soon.</span>
                </div>
              )}
            </div>

            {/* Features List */}
            <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 text-center opacity-0 animate-fade-in [animation-delay:400ms]">
              <div className="p-4">
                <div className="text-2xl font-bold text-primary">14-day</div>
                <div className="text-sm text-muted-foreground">Free Trial</div>
              </div>
              <div className="p-4">
                <div className="text-2xl font-bold text-primary">No Credit Card</div>
                <div className="text-sm text-muted-foreground">Required</div>
              </div>
              <div className="p-4">
                <div className="text-2xl font-bold text-primary">Cancel Anytime</div>
                <div className="text-sm text-muted-foreground">No Questions Asked</div>
              </div>
              <div className="p-4">
                <div className="text-2xl font-bold text-primary">24/7</div>
                <div className="text-sm text-muted-foreground">Support</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA; 