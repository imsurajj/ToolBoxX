"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, MessageSquarePlus } from "lucide-react";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const mainNavItems = [
    { name: "Home", href: "/" },
  ];

  const landingNavItems = [
    { name: "Features", href: "#features" },
    { name: "How it Works", href: "#how-it-works" },
    { name: "Pricing", href: "#pricing" },
    { name: "Testimonials", href: "#testimonials" },
  ];

  return (
    <nav
      className={`fixed w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "py-4"
          : "py-4 bg-background/80 backdrop-blur-md border-b border-border/40"
      }`}
    >
      <div className={`mx-auto transition-all duration-300 ${
        isScrolled
          ? "max-w-[80%] bg-background/80 backdrop-blur-md shadow-lg rounded-full px-8 py-1"
          : "max-w-7xl px-4 sm:px-6 lg:px-8"
      }`}>
        <div className="flex items-center justify-between h-11">
          {/* Logo */}
          <Link
            href="/"
            className="text-xl font-bold text-primary hover:text-primary/80 transition-colors"
          >
            FileManager
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {landingNavItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm text-foreground/80 hover:text-primary transition-colors"
              >
                {item.name}
              </Link>
            ))}
            
            {/* Roadmap Link */}
            <Link
              href="/roadmap"
              className="text-sm font-medium text-black hover:text-primary transition-colors"
            >
              Roadmap
            </Link>

            {/* Request Feature Button */}
            <Link
              href="/request-feature"
              className={cn(
                "relative flex items-center rounded-md px-4 py-2 text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors overflow-hidden"
              )}
            >
              <span className="absolute inset-0 overflow-hidden rounded-md">
                <span className="absolute left-0 top-0 h-full w-[150%] -translate-x-full hover:translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-in-out hover:duration-700 group-hover:translate-x-full" />
              </span>
              <MessageSquarePlus className="mr-2 h-4 w-4" />
              <span className="relative">Request Feature</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-full text-foreground hover:bg-accent/50 transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden transition-all duration-300 ease-in-out ${
            isMobileMenuOpen
              ? "max-h-[400px] opacity-100 mt-4"
              : "max-h-0 opacity-0 overflow-hidden"
          }`}
        >
          <div className="bg-background/95 backdrop-blur-md rounded-2xl p-4 space-y-2 shadow-lg">
            {landingNavItems.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="block px-4 py-2.5 text-sm text-foreground/80 hover:text-primary hover:bg-accent/50 rounded-xl transition-all duration-300"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
            
            {/* Mobile Roadmap Link */}
            <Link
              href="/roadmap"
              className="block px-4 py-2.5 text-sm font-medium text-black hover:text-primary hover:bg-accent/50 rounded-xl transition-all duration-300"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Roadmap
            </Link>

            {/* Mobile Request Feature Link */}
            <Link
              href="/request-feature"
              className="block px-4 py-2.5 text-sm text-primary hover:bg-primary/10 rounded-xl transition-all duration-300"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Request Feature
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar; 