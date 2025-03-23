"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { 
  ArrowRight, 
  CheckCircle2, 
  LifeBuoy, 
  HelpCircle, 
  FileQuestion, 
  Newspaper, 
  MessageSquareText, 
  Mail,
  Search,
  ChevronDown,
  ChevronUp
} from "lucide-react";

interface FAQ {
  question: string;
  answer: string;
  category?: string;
}

export default function SupportPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [activeCategory, setActiveCategory] = useState<string | "all">("all");
  const faqRefs = useRef<Array<HTMLDivElement | null>>([]);
  
  const faqCategories = [
    { id: "all", name: "All Questions" },
    { id: "general", name: "General" },
    { id: "tools", name: "Tools Usage" },
    { id: "account", name: "Account" },
    { id: "technical", name: "Technical" },
  ];
  
  const faqs: FAQ[] = [
    {
      question: "How do I convert PDF to Image?",
      answer: "To convert a PDF to images, navigate to our PDF to Image tool, upload your PDF file, select your preferred image format (JPG or PNG), and click the Convert button. You can then download your converted images individually or as a zip file.",
      category: "tools"
    },
    {
      question: "Is there a file size limit for compression?",
      answer: "Yes, our free tier has a 100MB file size limit for compression. For larger files, consider upgrading to our Premium plan which allows files up to 2GB in size.",
      category: "technical"
    },
    {
      question: "Are my files stored on your servers?",
      answer: "No, we don't store your files permanently. Files are temporarily held during processing and are automatically deleted afterward. Your privacy and data security are our top priorities.",
      category: "general"
    },
    {
      question: "How do I batch process multiple files?",
      answer: "To process multiple files, go to our Batch Processing tool, select the operation type (convert, rename, resize, etc.), upload your files, configure your settings, and start processing. You can then download all processed files as a zip archive.",
      category: "tools"
    },
    {
      question: "Can I use ToolBoxX offline?",
      answer: "Currently, ToolBoxX requires an internet connection as it's a web-based application. However, we're working on desktop applications for offline use which will be available in the future.",
      category: "general"
    },
    {
      question: "How do I create an account?",
      answer: "Click the 'Sign Up' button in the top right corner of the page. Enter your email address and create a password. You'll receive a verification email to activate your account. Once verified, you can log in and access all tools.",
      category: "account"
    },
    {
      question: "Can I recover deleted files?",
      answer: "Since we don't store your files permanently, we cannot recover files that have been deleted or processed. We recommend keeping local backups of your important files before processing them with our tools.",
      category: "technical"
    },
    {
      question: "How secure are my files during processing?",
      answer: "We take security seriously. All file transfers use secure HTTPS connections, and files are processed in isolated environments. After processing, files are automatically deleted from our servers. We never access the content of your files.",
      category: "general"
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, Mastercard, American Express), PayPal, and in select regions, we also support local payment methods and digital wallets like Apple Pay and Google Pay.",
      category: "account"
    },
    {
      question: "How do I cancel my premium subscription?",
      answer: "To cancel your subscription, log in to your account, go to 'Account Settings' > 'Subscription', and click 'Cancel Subscription'. Your premium features will remain active until the end of your current billing cycle.",
      category: "account"
    }
  ];
  
  const supportCategories = [
    {
      title: "Documentation",
      description: "Comprehensive guides for all our tools",
      icon: <FileQuestion className="h-10 w-10 text-blue-500" />,
      href: "/docs",
      color: "bg-blue-100 dark:bg-blue-900"
    },
    {
      title: "Video Tutorials",
      description: "Step-by-step video instructions",
      icon: <Newspaper className="h-10 w-10 text-green-500" />,
      href: "/tutorials",
      color: "bg-green-100 dark:bg-green-900"
    },
    {
      title: "Community Forum",
      description: "Ask questions and share knowledge",
      icon: <MessageSquareText className="h-10 w-10 text-purple-500" />,
      href: "/forum",
      color: "bg-purple-100 dark:bg-purple-900"
    },
    {
      title: "Email Support",
      description: "Get help from our support team",
      icon: <Mail className="h-10 w-10 text-red-500" />,
      href: "mailto:support@toolboxx.example.com",
      color: "bg-red-100 dark:bg-red-900"
    }
  ];
  
  const filteredFaqs = faqs.filter(faq => 
    (activeCategory === "all" || faq.category === activeCategory) &&
    (faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
    faq.answer.toLowerCase().includes(searchQuery.toLowerCase()))
  );
  
  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };
  
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-primary/10 to-background py-20">
          <div className="container px-4 mx-auto text-center">
            <div className="inline-block p-3 rounded-full bg-primary/10 mb-6">
              <LifeBuoy className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground mb-4 md:text-5xl">
              Help & Support
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
              Find answers to common questions, explore our documentation, or reach out for personalized assistance.
            </p>
            <div className="relative max-w-md mx-auto">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search className="h-5 w-5 text-muted-foreground" />
              </div>
              <input
                type="text"
                placeholder="Search for answers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-10 pr-4 py-3 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>
          </div>
        </section>
        
        {/* Categories Section */}
        <section className="py-16 bg-background">
          <div className="container px-4 mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Support Resources</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {supportCategories.map((category, index) => (
                <Link 
                  key={index} 
                  href={category.href}
                  className="flex flex-col items-center text-center p-6 rounded-lg border border-border bg-card hover:shadow-md transition-shadow duration-300 hover:scale-105 transition-transform"
                >
                  <div className={`rounded-full ${category.color} p-4 mb-4`}>
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{category.title}</h3>
                  <p className="text-muted-foreground mb-4">{category.description}</p>
                  <div className="mt-auto flex items-center text-primary font-medium">
                    <span>Learn more</span>
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
        
        {/* FAQ Section */}
        <section className="py-16 bg-muted/30">
          <div className="container px-4 mx-auto">
            <div className="flex items-center justify-center mb-8">
              <HelpCircle className="h-8 w-8 text-primary mr-3" />
              <h2 className="text-3xl font-bold">Frequently Asked Questions</h2>
            </div>
            
            {/* FAQ Category Tabs */}
            <div className="flex flex-wrap justify-center gap-2 mb-10">
              {faqCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => {
                    setActiveCategory(category.id);
                    setExpandedFaq(null);
                  }}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors
                    ${activeCategory === category.id 
                      ? 'bg-primary text-primary-foreground' 
                      : 'bg-muted hover:bg-muted/80 text-foreground'}`}
                >
                  {category.name}
                </button>
              ))}
            </div>
            
            <div className="max-w-3xl mx-auto space-y-4">
              {filteredFaqs.length > 0 ? (
                filteredFaqs.map((faq, index) => (
                  <div 
                    key={index} 
                    ref={(el) => { faqRefs.current[index] = el; }}
                    className="border border-border rounded-lg bg-card overflow-hidden shadow-sm hover:shadow-md transition-shadow"
                  >
                    <button
                      className="flex justify-between items-center w-full p-5 text-left focus:outline-none"
                      onClick={() => toggleFaq(index)}
                      aria-expanded={expandedFaq === index}
                    >
                      <span className="font-medium text-lg">{faq.question}</span>
                      <span className="ml-4 transform transition-transform duration-300 ease-in-out">
                        {expandedFaq === index ? (
                          <ChevronUp className="h-5 w-5 text-primary" />
                        ) : (
                          <ChevronDown className="h-5 w-5 text-primary" />
                        )}
                      </span>
                    </button>
                    <div 
                      className={`overflow-hidden transition-all duration-300 ease-in-out ${
                        expandedFaq === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <div className="p-5 pt-0 border-t border-border">
                        <p className="text-muted-foreground">{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 bg-card rounded-lg border border-border p-6">
                  <HelpCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-lg font-medium mb-2">No results found for &quot;{searchQuery}&quot;</p>
                  <p className="text-muted-foreground mb-6">Try a different search term or browse all FAQs</p>
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setActiveCategory("all");
                    }}
                    className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
                  >
                    Clear Search
                  </button>
                </div>
              )}
            </div>
            
            <div className="mt-12 text-center">
              <p className="text-muted-foreground mb-4">Still have questions? We&apos;re here to help!</p>
              <Link
                href="mailto:support@toolboxx.example.com"
                className="inline-flex items-center px-6 py-3 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
              >
                <Mail className="mr-2 h-5 w-5" />
                Contact Support
              </Link>
            </div>
          </div>
        </section>
        
        {/* Stats/Features Section */}
        <section className="py-16 bg-background">
          <div className="container px-4 mx-auto">
            <h2 className="text-3xl font-bold text-center mb-12">Why Choose ToolBoxX</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-6 rounded-lg border border-transparent hover:border-border transition-colors duration-300">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 text-blue-500 mb-4 dark:bg-blue-900">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Reliable Support</h3>
                <p className="text-muted-foreground">
                  Our dedicated support team responds to inquiries within 24 hours, ensuring you get help when you need it.
                </p>
              </div>
              <div className="text-center p-6 rounded-lg border border-transparent hover:border-border transition-colors duration-300">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-500 mb-4 dark:bg-green-900">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Comprehensive Documentation</h3>
                <p className="text-muted-foreground">
                  Detailed guides and tutorials for all our tools, making it easy to accomplish any file task.
                </p>
              </div>
              <div className="text-center p-6 rounded-lg border border-transparent hover:border-border transition-colors duration-300">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-purple-100 text-purple-500 mb-4 dark:bg-purple-900">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Active Community</h3>
                <p className="text-muted-foreground">
                  Join thousands of users in our community forum to share tips, tricks, and get help from fellow users.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      {/* Footer only included on this page */}
    </div>
  );
} 