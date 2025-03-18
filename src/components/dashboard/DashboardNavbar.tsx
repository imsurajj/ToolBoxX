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
  
  const isRequestFeaturePage = pathname === "/request-feature";

  useEffect(() => {
    // Add animation on mount
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 100);
    return () => clearTimeout(timer);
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
        "fixed top-0 left-0 right-0 z-40 flex h-16 items-center justify-between border-b border-border bg-background px-4 md:px-6",
        "transition-all duration-500 ease-in-out",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-full"
      )}
    >
      <div className="flex items-center gap-4">
        <Logo showText={false} className="md:hidden" />
        <Logo className="hidden md:flex" />
      </div>

      <div className="flex items-center">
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
    </header>
  );
} 