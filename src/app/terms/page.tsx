"use client";

import Link from "next/link";
import { FileText, ArrowRight, Shield, AlertTriangle, CheckCircle, Clock, User, Lock } from "lucide-react";
import Footer from "@/components/Footer";

export default function TermsPage() {
  const lastUpdated = "January 15, 2023";
  
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-primary/20 to-background py-16">
          <div className="container px-4 mx-auto text-center">
            <div className="inline-flex p-4 rounded-full bg-primary/10 mb-6 animate-pulse">
              <FileText className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground mb-4 md:text-5xl">
              Terms of Service
            </h1>
            <p className="text-muted-foreground text-lg">
              Last updated: <span className="font-medium">{lastUpdated}</span>
            </p>
            <div className="w-20 h-1 bg-primary/60 mx-auto mt-8 rounded-full"></div>
          </div>
        </section>
        
        {/* Content Section */}
        <section className="py-16 bg-background">
          <div className="container px-4 mx-auto">
            <div className="max-w-4xl mx-auto">
              {/* Introduction Card */}
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-xl p-6 mb-10 shadow-sm">
                <div className="flex items-start">
                  <div className="mr-4 mt-1">
                    <AlertTriangle className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-blue-700 dark:text-blue-300">Important Notice</h3>
                    <p className="text-blue-600 dark:text-blue-200">
                      By accessing and using ToolBoxX, you agree to be bound by these Terms of Service. Please read them carefully before using our services.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="prose prose-lg dark:prose-invert max-w-none">
                {/* Section 1 */}
                <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-8 mb-8 shadow-sm">
                  <div className="flex items-center mb-4">
                    <div className="flex-shrink-0 mr-3">
                      <div className="bg-primary/10 p-2 rounded-full">
                        <CheckCircle className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <h2 className="text-2xl font-bold m-0">1. Acceptance of Terms</h2>
                  </div>
                  <p>
                    By accessing and using ToolBoxX (&quot;the Service&quot;), you agree to be bound by these Terms of Service, all applicable laws and regulations, and agree that you are responsible for compliance with any applicable local laws. If you do not agree with any of these terms, you are prohibited from using or accessing this Service.
                  </p>
                </div>
                
                {/* Section 2 */}
                <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-8 mb-8 shadow-sm">
                  <div className="flex items-center mb-4">
                    <div className="flex-shrink-0 mr-3">
                      <div className="bg-purple-100 dark:bg-purple-900/30 p-2 rounded-full">
                        <Lock className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                      </div>
                    </div>
                    <h2 className="text-2xl font-bold m-0">2. Use License</h2>
                  </div>
                  <p>
                    Permission is granted to temporarily use the Service for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
                  </p>
                  <ul className="space-y-2 mt-4">
                    {[
                      "Modify or copy the materials",
                      "Use the materials for any commercial purpose",
                      "Attempt to decompile or reverse engineer any software contained in the Service",
                      "Remove any copyright or other proprietary notations from the materials",
                      `Transfer the materials to another person or &quot;mirror&quot; the materials on any other server`
                    ].map((item, i) => (
                      <li key={i} className="flex items-start">
                        <span className="inline-block bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 p-1 rounded-full mr-2 mt-1">
                          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M5 12h14"></path>
                          </svg>
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Section 3 */}
                <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-8 mb-8 shadow-sm">
                  <div className="flex items-center mb-4">
                    <div className="flex-shrink-0 mr-3">
                      <div className="bg-green-100 dark:bg-green-900/30 p-2 rounded-full">
                        <Shield className="h-6 w-6 text-green-600 dark:text-green-400" />
                      </div>
                    </div>
                    <h2 className="text-2xl font-bold m-0">3. File Processing and Storage</h2>
                  </div>
                  <p>
                    ToolBoxX processes files uploaded by users for conversion, compression, or other operations. We do not permanently store your uploaded files. Files are temporarily held during processing and automatically deleted afterward.
                  </p>
                  <p>
                    We employ reasonable security measures to protect your data during processing. However, no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
                  </p>
                </div>
                
                {/* Section 4 */}
                <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-8 mb-8 shadow-sm">
                  <div className="flex items-center mb-4">
                    <div className="flex-shrink-0 mr-3">
                      <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-full">
                        <User className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                      </div>
                    </div>
                    <h2 className="text-2xl font-bold m-0">4. User Responsibilities</h2>
                  </div>
                  <p>
                    You are responsible for:
                  </p>
                  <ul className="space-y-2 mt-4">
                    {[
                      "Ensuring you have the right to process the files you upload",
                      "Not uploading malicious files or attempting to compromise our services",
                      "Maintaining the confidentiality of any account credentials",
                      "All activities that occur under your account"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start">
                        <span className="inline-block bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 p-1 rounded-full mr-2 mt-1">
                          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12"></polyline>
                          </svg>
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Remaining Sections - Using a more compact format */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {/* Section 5 */}
                  <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm">
                    <div className="flex items-center mb-3">
                      <div className="flex-shrink-0 mr-2">
                        <div className="bg-amber-100 dark:bg-amber-900/30 p-1.5 rounded-full">
                          <Clock className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                        </div>
                      </div>
                      <h2 className="text-xl font-bold m-0">5. Service Limitations</h2>
                    </div>
                    <p>
                      Free tier users may experience limitations including:
                    </p>
                    <ul className="space-y-1.5 mt-3 text-sm">
                      <li className="flex items-start">
                        <span className="text-amber-600 dark:text-amber-400 mr-2">•</span>
                        <span>Maximum file size restrictions</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-amber-600 dark:text-amber-400 mr-2">•</span>
                        <span>Daily processing limits</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-amber-600 dark:text-amber-400 mr-2">•</span>
                        <span>Queue priority for processing</span>
                      </li>
                    </ul>
                    <p className="text-sm mt-3">
                      Premium subscriptions may remove or increase these limitations.
                    </p>
                  </div>
                  
                  {/* Section 6 */}
                  <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm">
                    <h2 className="text-xl font-bold mb-3">6. Disclaimer</h2>
                    <p className="text-sm">
                      The materials on ToolBoxX are provided on an &apos;as is&apos; basis. ToolBoxX makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
                    </p>
                  </div>
                  
                  {/* Section 7 */}
                  <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm">
                    <h2 className="text-xl font-bold mb-3">7. Limitations</h2>
                    <p className="text-sm">
                      In no event shall ToolBoxX or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the Service, even if ToolBoxX or a ToolBoxX authorized representative has been notified orally or in writing of the possibility of such damage.
                    </p>
                  </div>
                  
                  {/* Section 8 */}
                  <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm">
                    <h2 className="text-xl font-bold mb-3">8. Modifications</h2>
                    <p className="text-sm">
                      ToolBoxX may revise these terms of service at any time without notice. By using this Service you are agreeing to be bound by the then current version of these terms of service.
                    </p>
                  </div>
                </div>
                
                {/* Section 9 - Final section with more emphasis */}
                <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-8 mt-8 shadow-sm">
                  <h2 className="text-2xl font-bold mb-4">9. Governing Law</h2>
                  <p>
                    These terms and conditions are governed by and construed in accordance with the laws and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
                  </p>
                </div>
              </div>
              
              {/* Call to Action */}
              <div className="mt-16 rounded-xl bg-gradient-to-r from-primary/10 to-primary/5 p-8 shadow-sm">
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-4">Have questions about our Terms of Service?</h3>
                  <Link
                    href="/support"
                    className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-white hover:bg-primary/90 transition-colors shadow-sm"
                  >
                    Contact our support team
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                  
                  <div className="mt-6 pt-6 border-t border-primary/20">
                    <Link
                      href="/privacy"
                      className="inline-flex items-center px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm"
                    >
                      <Shield className="mr-2 h-4 w-4" />
                      View Privacy Policy
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      
      {/* Footer included on this page */}
      <Footer />
    </div>
  );
} 