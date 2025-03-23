"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { MessageSquarePlus, Home } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { useState, useEffect } from "react";

export function DashboardNavbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [announcementVisible, setAnnouncementVisible] = useState(true);
  
  const isRequestFeaturePage = pathname === "/request-feature";

  useEffect(() => {
    // Reset the announcement visibility on page load
    try {
      sessionStorage.removeItem('announcementDismissed');
      setAnnouncementVisible(true);
    } catch (error) {
      console.error("Error managing sessionStorage:", error);
    }
    
    // Add animation on mount
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    // Listen for announcement bar dismissal
    const handleAnnouncementDismissed = () => {
      setAnnouncementVisible(false);
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("announcementDismissed", handleAnnouncementDismissed);
    
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("announcementDismissed", handleAnnouncementDismissed);
    };
  }, []);

  const handleNavigation = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setIsLoading(true);
    
    if (isRequestFeaturePage) {
      router.push("/");
    } else {
      router.push("/request-feature");
    }
  };

  return (
    <header 
      className={cn(
        "fixed w-full z-50 transition-all duration-300",
        announcementVisible ? "top-[42px]" : "top-0", // Adjust top position based on announcement visibility
        isScrolled
          ? "bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 shadow-lg dark:from-blue-950 dark:via-indigo-950 dark:to-purple-950"
          : "bg-background",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between h-9">
          <div className="flex items-center gap-4">
            <Logo showText={false} className="md:hidden" />
            <Logo className="hidden md:flex" />
          </div>

          <div className="flex items-center space-x-8">
            {/* Roadmap Link */}
            <Link
              href="/roadmap"
              className="text-sm font-medium text-black hover:text-primary transition-colors dark:text-white"
            >
              Roadmap
            </Link>

            {/* Toggle between Request Feature and Back to Home buttons */}
            <Link 
              href={isRequestFeaturePage ? "/" : "/request-feature"}
              onClick={handleNavigation}
              className={cn(
                "relative flex items-center rounded-md px-4 py-2 text-sm font-medium transition-colors overflow-hidden",
                isRequestFeaturePage 
                  ? "border border-primary bg-transparent text-primary hover:bg-primary/10" 
                  : "bg-primary text-primary-foreground hover:bg-primary/90",
                isLoading && "opacity-80 pointer-events-none"
              )}
            >
              {!isRequestFeaturePage && (
                <span className="absolute inset-0 overflow-hidden rounded-md">
                  <span className="absolute left-0 top-0 h-full w-[150%] -translate-x-full hover:translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-in-out hover:duration-700 group-hover:translate-x-full" />
                </span>
              )}
              {isRequestFeaturePage ? (
                <>
                  <Home className="mr-2 h-4 w-4" />
                  <span className="relative">Back to Home</span>
                </>
              ) : (
                <>
                  <MessageSquarePlus className="mr-2 h-4 w-4" />
                  <span className="relative">Request Feature</span>
                </>
              )}
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
} 