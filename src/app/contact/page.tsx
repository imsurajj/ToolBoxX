import Link from "next/link";
import { Mail, MapPin, Phone, MessageSquare, LifeBuoy, Building, ArrowRight } from "lucide-react";

export default function ContactPage() {
  return (
    <div className="py-12 sm:py-16 md:py-20 space-y-16">
      {/* Hero Section */}
      <section className="container mx-auto space-y-6 text-center">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold">
          Get in <span className="text-primary">Touch</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Have questions or need assistance? We&apos;re here to help
        </p>
      </section>

      {/* Main Content */}
      <section className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-8">
            <div>
              <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
              <p className="text-muted-foreground mb-8">
                Reach out to us with any questions about our tools, pricing, or technical support needs.
              </p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold">Email</h3>
                    <p className="text-muted-foreground">
                      <a 
                        href="mailto:support@toolboxx.com" 
                        className="hover:text-primary transition-colors"
                      >
                        support@toolboxx.com
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold">Location</h3>
                    <p className="text-muted-foreground">
                      San Francisco, CA<br />
                      United States
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold">Phone</h3>
                    <p className="text-muted-foreground">
                      <a 
                        href="tel:+15551234567" 
                        className="hover:text-primary transition-colors"
                      >
                        +1 (555) 123-4567
                      </a>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Options */}
            <div className="bg-slate-50 rounded-xl p-6 space-y-6">
              <h3 className="text-lg font-semibold">Quick Links</h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <MessageSquare className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium">Live Chat Support</h4>
                    <p className="text-xs text-muted-foreground mb-1">
                      Available Monday-Friday, 9AM-5PM PT
                    </p>
                    <Link 
                      href="/support/chat"
                      className="text-xs text-primary font-medium hover:underline inline-flex items-center"
                    >
                      Start a chat
                      <ArrowRight className="ml-1 h-3 w-3" />
                    </Link>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <LifeBuoy className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium">Help Center</h4>
                    <p className="text-xs text-muted-foreground mb-1">
                      Find answers to frequently asked questions
                    </p>
                    <Link 
                      href="/support"
                      className="text-xs text-primary font-medium hover:underline inline-flex items-center"
                    >
                      Visit help center
                      <ArrowRight className="ml-1 h-3 w-3" />
                    </Link>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <Building className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <h4 className="text-sm font-medium">Enterprise Support</h4>
                    <p className="text-xs text-muted-foreground mb-1">
                      Dedicated support for business customers
                    </p>
                    <Link 
                      href="/enterprise"
                      className="text-xs text-primary font-medium hover:underline inline-flex items-center"
                    >
                      Learn more
                      <ArrowRight className="ml-1 h-3 w-3" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 md:p-8">
              <h2 className="text-2xl font-bold mb-6">Send us a Message</h2>

              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label htmlFor="first-name" className="text-sm font-medium">
                      First name
                    </label>
                    <input
                      id="first-name"
                      name="first-name"
                      type="text"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      placeholder="John"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="last-name" className="text-sm font-medium">
                      Last name
                    </label>
                    <input
                      id="last-name"
                      name="last-name"
                      type="text"
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      placeholder="Doe"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    placeholder="john.doe@example.com"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-medium">
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    placeholder="How can we help you?"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    placeholder="Tell us how we can help..."
                  ></textarea>
                </div>

                <div>
                  <button 
                    type="submit"
                    className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="container mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-muted-foreground max-w-3xl mx-auto">
            Find quick answers to common questions about our tools and services
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold mb-2">What file formats do you support?</h3>
            <p className="text-muted-foreground">
              Our tools support a wide variety of file formats including PDF, images (JPG, PNG, SVG, etc.), audio files (MP3, WAV), video files (MP4, MOV), and more. Check each tool&apos;s specific page for detailed format support.
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold mb-2">Is my data secure?</h3>
            <p className="text-muted-foreground">
              Yes, we take data security seriously. Files are processed in your browser whenever possible, and we don&apos;t store your files on our servers unless absolutely necessary for processing. Any temporarily stored files are automatically deleted after processing.
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold mb-2">Do you offer bulk processing?</h3>
            <p className="text-muted-foreground">
              Yes, many of our tools support batch processing, allowing you to transform multiple files at once. This feature is available on both free and premium plans, with higher limits for premium users.
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200">
            <h3 className="text-lg font-semibold mb-2">How do I upgrade my plan?</h3>
            <p className="text-muted-foreground">
              You can upgrade to a premium plan by visiting your account settings and selecting &quot;Upgrade Plan.&quot; We offer monthly and annual billing options, with discounts for annual subscriptions.
            </p>
          </div>
        </div>

        <div className="text-center mt-8">
          <Link 
            href="/support"
            className="inline-flex items-center text-primary font-medium hover:underline"
          >
            View all FAQs
            <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
} 