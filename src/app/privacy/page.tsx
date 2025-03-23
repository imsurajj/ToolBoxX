"use client";

import Link from "next/link";
import { Shield, ArrowRight, FileText, Lock, Eye, Server, Globe, CheckCircle2, Bell, UserCheck } from "lucide-react";
import Footer from "@/components/Footer";

export default function PrivacyPage() {
  const lastUpdated = "January 15, 2023";
  
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-gradient-to-b from-primary/20 to-background py-16">
          <div className="container px-4 mx-auto text-center">
            <div className="inline-flex p-4 rounded-full bg-primary/10 mb-6 animate-pulse">
              <Shield className="h-10 w-10 text-primary" />
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground mb-4 md:text-5xl">
              Privacy Policy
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
              <div className="bg-green-50 dark:bg-green-900/20 border border-green-100 dark:border-green-800 rounded-xl p-6 mb-10 shadow-sm">
                <div className="flex items-start">
                  <div className="mr-4 mt-1">
                    <Lock className="h-6 w-6 text-green-600 dark:text-green-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-2 text-green-700 dark:text-green-300">Your Privacy Matters</h3>
                    <p className="text-green-600 dark:text-green-200">
                      At ToolBoxX, we take your privacy seriously. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our service.
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="prose prose-lg dark:prose-invert max-w-none">
                {/* Section 1 */}
                <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-8 mb-8 shadow-sm">
                  <div className="flex items-center mb-4">
                    <div className="flex-shrink-0 mr-3">
                      <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-full">
                        <Eye className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                      </div>
                    </div>
                    <h2 className="text-2xl font-bold m-0">1. Information We Collect</h2>
                  </div>
                  
                  <div className="space-y-4 mt-4">
                    <div className="bg-blue-50/50 dark:bg-blue-900/10 p-4 rounded-lg">
                      <p className="font-medium text-blue-800 dark:text-blue-300 mb-1">Personal Information</p>
                      <p className="text-slate-700 dark:text-slate-300">
                        When you create an account, we collect your email address and password. If you choose to provide additional information such as your name or profile picture, we collect that too.
                      </p>
                    </div>
                    
                    <div className="bg-blue-50/50 dark:bg-blue-900/10 p-4 rounded-lg">
                      <p className="font-medium text-blue-800 dark:text-blue-300 mb-1">File Data</p>
                      <p className="text-slate-700 dark:text-slate-300">
                        We temporarily process the files you upload to use our tools. This includes PDF documents, images, and other file types supported by our services.
                      </p>
                    </div>
                    
                    <div className="bg-blue-50/50 dark:bg-blue-900/10 p-4 rounded-lg">
                      <p className="font-medium text-blue-800 dark:text-blue-300 mb-1">Usage Information</p>
                      <p className="text-slate-700 dark:text-slate-300">
                        We collect information about how you use our service, including pages visited, tools used, and actions taken.
                      </p>
                    </div>
                    
                    <div className="bg-blue-50/50 dark:bg-blue-900/10 p-4 rounded-lg">
                      <p className="font-medium text-blue-800 dark:text-blue-300 mb-1">Device Information</p>
                      <p className="text-slate-700 dark:text-slate-300">
                        We collect information about your device, including your IP address, browser type, operating system, and device identifiers.
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* Section 2 */}
                <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-8 mb-8 shadow-sm">
                  <div className="flex items-center mb-4">
                    <div className="flex-shrink-0 mr-3">
                      <div className="bg-purple-100 dark:bg-purple-900/30 p-2 rounded-full">
                        <UserCheck className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                      </div>
                    </div>
                    <h2 className="text-2xl font-bold m-0">2. How We Use Your Information</h2>
                  </div>
                  <p>
                    We use the information we collect to:
                  </p>
                  <ul className="space-y-2 mt-4">
                    {[
                      "Provide and maintain our service",
                      "Process your files according to the tools you use",
                      "Improve and personalize your experience",
                      "Communicate with you about service updates",
                      "Detect and prevent fraudulent or unauthorized activity",
                      "Comply with legal obligations"
                    ].map((item, i) => (
                      <li key={i} className="flex items-start">
                        <span className="inline-block bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 p-1 rounded-full mr-2 mt-1">
                          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12"></polyline>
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
                        <Server className="h-6 w-6 text-green-600 dark:text-green-400" />
                      </div>
                    </div>
                    <h2 className="text-2xl font-bold m-0">3. File Processing and Storage</h2>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex">
                      <div className="mr-2 flex-shrink-0 mt-1">
                        <div className="w-5 h-5 rounded-full bg-green-100 dark:bg-green-900/50 flex items-center justify-center">
                          <span className="text-green-600 dark:text-green-400 text-xs">1</span>
                        </div>
                      </div>
                      <div>
                        <p className="font-medium text-slate-900 dark:text-slate-100">Temporary Processing</p>
                        <p className="text-slate-700 dark:text-slate-300">
                          We process your files solely to provide the requested service (conversion, compression, etc.). Files are stored temporarily during processing and are automatically deleted afterward.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex">
                      <div className="mr-2 flex-shrink-0 mt-1">
                        <div className="w-5 h-5 rounded-full bg-green-100 dark:bg-green-900/50 flex items-center justify-center">
                          <span className="text-green-600 dark:text-green-400 text-xs">2</span>
                        </div>
                      </div>
                      <div>
                        <p className="font-medium text-slate-900 dark:text-slate-100">No Permanent Storage</p>
                        <p className="text-slate-700 dark:text-slate-300">
                          We do not permanently store your uploaded files or converted results on our servers unless you explicitly use our storage feature.
                        </p>
                      </div>
                    </div>
                    
                    <div className="flex">
                      <div className="mr-2 flex-shrink-0 mt-1">
                        <div className="w-5 h-5 rounded-full bg-green-100 dark:bg-green-900/50 flex items-center justify-center">
                          <span className="text-green-600 dark:text-green-400 text-xs">3</span>
                        </div>
                      </div>
                      <div>
                        <p className="font-medium text-slate-900 dark:text-slate-100">No Content Analysis</p>
                        <p className="text-slate-700 dark:text-slate-300">
                          We do not analyze the content of your files for any purpose other than providing the requested service.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Section 4-7 in Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  {/* Section 4 */}
                  <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm">
                    <h2 className="text-xl font-bold flex items-center mb-4">
                      <span className="bg-amber-100 dark:bg-amber-900/30 p-1.5 rounded-full mr-2">
                        <Bell className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                      </span>
                      4. Cookies and Tracking
                    </h2>
                    <p className="text-sm">
                      We use cookies and similar tracking technologies to track activity on our service and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.
                    </p>
                  </div>
                  
                  {/* Section 5 */}
                  <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm">
                    <h2 className="text-xl font-bold mb-4">5. Data Sharing and Disclosure</h2>
                    <p className="text-sm mb-3">
                      We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except in the following circumstances:
                    </p>
                    <ul className="space-y-1.5 ml-2 text-sm">
                      <li className="flex items-start">
                        <span className="text-primary mr-2">•</span>
                        <span>With service providers who perform services on our behalf</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-primary mr-2">•</span>
                        <span>To comply with legal obligations</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-primary mr-2">•</span>
                        <span>To protect and defend our rights and property</span>
                      </li>
                      <li className="flex items-start">
                        <span className="text-primary mr-2">•</span>
                        <span>With your consent or at your direction</span>
                      </li>
                    </ul>
                  </div>
                  
                  {/* Section 6 */}
                  <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm">
                    <h2 className="text-xl font-bold mb-4">6. Data Security</h2>
                    <p className="text-sm">
                      We implement appropriate technical and organizational measures to protect the security of your personal information. However, no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
                    </p>
                  </div>
                  
                  {/* Section 7 */}
                  <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm">
                    <h2 className="text-xl font-bold flex items-center mb-4">
                      <span className="bg-blue-100 dark:bg-blue-900/30 p-1.5 rounded-full mr-2">
                        <Globe className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                      </span>
                      7. International Data Transfers
                    </h2>
                    <p className="text-sm">
                      Your information may be transferred to and processed in countries other than the one in which you reside. We ensure appropriate safeguards are in place to protect your information when transferred internationally.
                    </p>
                  </div>
                </div>
                
                {/* Section 8 - Your Rights */}
                <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-8 mb-8 shadow-sm">
                  <div className="flex items-center mb-6">
                    <div className="flex-shrink-0 mr-3">
                      <div className="bg-primary/10 p-2 rounded-full">
                        <CheckCircle2 className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <h2 className="text-2xl font-bold m-0">8. Your Rights</h2>
                  </div>
                  
                  <p className="mb-6">
                    Depending on your location, you may have certain rights regarding your personal information, including:
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {[
                      { title: "Right to Access", description: "Request access to your personal data" },
                      { title: "Right to Rectification", description: "Request correction of inaccurate data" },
                      { title: "Right to Erasure", description: "Request deletion of your personal data" },
                      { title: "Right to Restrict", description: "Request limitation of processing" },
                      { title: "Right to Portability", description: "Request transfer of your data" },
                      { title: "Right to Object", description: "Object to processing of your data" }
                    ].map((right, i) => (
                      <div key={i} className="bg-slate-50 dark:bg-slate-700/30 p-4 rounded-lg">
                        <h3 className="text-base font-semibold mb-1 text-primary">{right.title}</h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400">{right.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
                
                {/* Final Sections */}
                <div className="space-y-8">
                  {/* Section 9 */}
                  <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm">
                    <h2 className="text-xl font-bold mb-3">9. Changes to This Privacy Policy</h2>
                    <p className="text-sm">
                      We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the &quot;Last updated&quot; date.
                    </p>
                  </div>
                  
                  {/* Section 10 */}
                  <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 p-6 shadow-sm">
                    <h2 className="text-xl font-bold mb-3">10. Contact Us</h2>
                    <p className="text-sm">
                      If you have any questions about this Privacy Policy, please contact us at <a href="mailto:privacy@toolboxx.example.com" className="text-primary hover:underline">privacy@toolboxx.example.com</a>.
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Call to Action */}
              <div className="mt-16 rounded-xl bg-gradient-to-r from-green-100 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 p-8 shadow-sm">
                <div className="text-center">
                  <h3 className="text-xl font-semibold mb-4">Have questions about our Privacy Policy?</h3>
                  <Link
                    href="/support"
                    className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-white hover:bg-primary/90 transition-colors shadow-sm"
                  >
                    Contact our support team
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                  
                  <div className="mt-6 pt-6 border-t border-primary/20">
                    <Link
                      href="/terms"
                      className="inline-flex items-center px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md text-sm font-medium hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm"
                    >
                      <FileText className="mr-2 h-4 w-4" />
                      View Terms of Service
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