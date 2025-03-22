"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Github,
  Youtube,
} from "lucide-react";

const footerLinks = {
  product: [
    { name: "Features", href: "/features" },
    { name: "Tools", href: "/tools" },
    { name: "Roadmap", href: "/roadmap" },
    { name: "Request Feature", href: "/request-feature" },
  ],
  company: [
    { name: "About", href: "/about" },
    { name: "Team", href: "/team" },
    { name: "Careers", href: "/careers" },
    { name: "Contact", href: "/contact" },
  ],
  resources: [
    { name: "Documentation", href: "/docs" },
    { name: "Help & Support", href: "/support" },
    { name: "API", href: "/api" },
    { name: "Status", href: "/status" },
  ],
  legal: [
    { name: "Privacy Policy", href: "/privacy" },
    { name: "Terms of Service", href: "/terms" },
    { name: "Cookie Policy", href: "/cookies" },
    { name: "GDPR", href: "/gdpr" },
  ],
};

const socialLinks = [
  { name: "Facebook", icon: Facebook, href: "https://facebook.com" },
  { name: "Twitter", icon: Twitter, href: "https://twitter.com" },
  { name: "Instagram", icon: Instagram, href: "https://instagram.com" },
  { name: "LinkedIn", icon: Linkedin, href: "https://linkedin.com" },
  { name: "GitHub", icon: Github, href: "https://github.com" },
  { name: "YouTube", icon: Youtube, href: "https://youtube.com" },
];

const Footer = () => {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 py-8 sm:py-12 mt-20">
      <div className="container mx-auto px-4 md:px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-x-8 gap-y-10 mb-8 sm:mb-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center mb-3">
              <Image 
                src="/favicon.svg" 
                alt="ToolBoxX Logo" 
                width={24} 
                height={24} 
                className="mr-2.5" 
              />
              <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">
                TOOLBOXX
              </h3>
            </div>
            <p className="text-sm text-muted-foreground">
              Transform, optimize, and organize files
            </p>
          </div>

          {/* Links */}
          <div className="md:col-span-4 grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-10">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
                  {category === "product" ? "PRODUCT" : 
                   category === "company" ? "COMPANY" : 
                   category === "resources" ? "RESOURCES" : "LEGAL"}
                </h3>
                <ul className="space-y-3">
                  {links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 sm:pt-8 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground order-2 sm:order-1">
              © {new Date().getFullYear()} ToolBoxX. All rights reserved.
            </p>

            {/* Social Links */}
            <div className="flex items-center gap-4 mb-4 sm:mb-0 order-1 sm:order-2">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  className="text-muted-foreground hover:text-primary transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer; 