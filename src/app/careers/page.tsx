import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Box, Award, Code, Users, Globe, BriefcaseBusiness, Mail, AlertCircle } from "lucide-react";

interface JobOpening {
  title: string;
  department: string;
  location: string;
  type: string; 
  description: string;
  responsibilities: string[];
  requirements: string[];
  slug: string;
}

// Empty job openings array - no current positions
const jobOpenings: JobOpening[] = [];

const benefits = [
  {
    icon: <Globe className="h-5 w-5 text-primary" />,
    title: "Remote-First Culture",
    description: "Work from anywhere with flexible hours and a focus on results rather than location."
  },
  {
    icon: <BriefcaseBusiness className="h-5 w-5 text-primary" />,
    title: "Competitive Compensation",
    description: "Competitive salary, equity options, and comprehensive health benefits."
  },
  {
    icon: <Award className="h-5 w-5 text-primary" />,
    title: "Professional Growth",
    description: "Learning stipend for conferences, courses, and professional development opportunities."
  },
  {
    icon: <Box className="h-5 w-5 text-primary" />,
    title: "Home Office Setup",
    description: "Budget for your home office setup and monthly internet stipend."
  },
  {
    icon: <Users className="h-5 w-5 text-primary" />,
    title: "Team Retreats",
    description: "Regular company retreats to connect with team members from around the world."
  },
  {
    icon: <Code className="h-5 w-5 text-primary" />,
    title: "Open Source Contributions",
    description: "Dedicated time for contributing to open source projects and personal development."
  }
];

export default function CareersPage() {
  return (
    <div className="py-12 sm:py-16 md:py-20 space-y-16">
      {/* Hero Section */}
      <section className="container mx-auto space-y-6 text-center">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold">
          Join Our <span className="text-primary">Team</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Help us build the future of file management and transformation tools
        </p>
      </section>

      {/* Why Join Us */}
      <section className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold">Why Join ToolBoxX?</h2>
            <p className="text-muted-foreground">
              At ToolBoxX, we&apos;re building tools that simplify complex file operations for users worldwide. Our team is passionate about creating intuitive, powerful solutions that make digital workflows more efficient.
            </p>
            <p className="text-muted-foreground">
              We&apos;re a remote-first company with team members across the globe, connected by our shared mission to make powerful file management accessible to everyone.
            </p>
            <div className="pt-2">
              <Link 
                href="#openings" 
                className="inline-flex items-center text-primary font-medium hover:underline"
              >
                View current openings
                <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="relative h-64 md:h-80 rounded-xl overflow-hidden shadow-lg">
            <Image
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1170&auto=format&fit=crop"
              alt="Team collaboration"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="bg-slate-50 py-16">
        <div className="container mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Benefits & Perks</h2>
            <p className="text-muted-foreground">
              We believe in taking care of our team with benefits that support both professional growth and personal wellbeing
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm">
                <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  {benefit.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground text-sm">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Current Openings */}
      <section id="openings" className="container mx-auto scroll-mt-20">
        <h2 className="text-2xl md:text-3xl font-bold mb-8">Current Openings</h2>
        
        {jobOpenings.length > 0 ? (
          <div className="space-y-6">
            {jobOpenings.map((job, index) => (
              <div 
                key={index} 
                className="border border-slate-200 rounded-xl overflow-hidden hover:border-primary/40 transition-colors group"
              >
                <div className="p-6 bg-white">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold group-hover:text-primary transition-colors">{job.title}</h3>
                      <p className="text-muted-foreground text-sm">{job.department}</p>
                    </div>
                    <div className="flex items-center gap-4 mt-2 md:mt-0">
                      <span className="inline-flex items-center rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                        {job.location}
                      </span>
                      <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-800">
                        {job.type}
                      </span>
                    </div>
                  </div>

                  <p className="text-muted-foreground mb-4">
                    {job.description}
                  </p>

                  <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                    <div className="flex items-center text-sm text-primary">
                      <Link 
                        href={`/careers/${job.slug}`}
                        className="inline-flex items-center font-medium hover:underline"
                      >
                        View Details
                        <ArrowRight className="ml-1 h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="border border-slate-200 rounded-xl p-8 bg-white text-center">
            <div className="inline-flex p-3 rounded-full bg-amber-100 mb-4">
              <AlertCircle className="h-6 w-6 text-amber-600" />
            </div>
            <h3 className="text-xl font-bold mb-2">No Current Openings</h3>
            <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
              We don&apos;t have any open positions at the moment, but we&apos;re always looking for talented individuals to join our team. 
              Feel free to send us your resumé for future consideration.
            </p>
            <Link 
              href="/contact" 
              className="inline-flex items-center justify-center rounded-md bg-primary px-5 py-2.5 text-white hover:bg-primary/90 transition-colors"
            >
              <Mail className="mr-2 h-4 w-4" />
              Send General Application
            </Link>
          </div>
        )}
      </section>

      {/* Don't see a role section - only show when there are job openings */}
      {jobOpenings.length > 0 && (
        <section className="container mx-auto bg-slate-50 rounded-xl p-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-xl font-bold mb-3">Don&apos;t see a role that fits?</h2>
            <p className="text-muted-foreground mb-6">
              We&apos;re always on the lookout for talented individuals. If you&apos;re passionate about what we do but don&apos;t see a role that matches your skills, send us your resume anyway!
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md bg-slate-900 px-5 py-2.5 text-white hover:bg-slate-800 transition-colors"
            >
              Contact Us
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </section>
      )}

      {/* Application Process */}
      <section className="container mx-auto">
        <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-6">Our Application Process</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-sm relative">
              <div className="absolute -top-4 -left-4 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold">
                1
              </div>
              <h3 className="text-lg font-semibold mb-2 mt-2">Application Review</h3>
              <p className="text-muted-foreground text-sm">
                We review your application, resume, and any additional materials you&apos;ve submitted. If there&apos;s a potential match, we&apos;ll reach out to schedule an initial conversation.
              </p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm relative">
              <div className="absolute -top-4 -left-4 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold">
                2
              </div>
              <h3 className="text-lg font-semibold mb-2 mt-2">Interviews & Assessment</h3>
              <p className="text-muted-foreground text-sm">
                You&apos;ll speak with team members from different departments and complete a practical assessment relevant to your role to demonstrate your skills and approach.
              </p>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-sm relative">
              <div className="absolute -top-4 -left-4 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white font-bold">
                3
              </div>
              <h3 className="text-lg font-semibold mb-2 mt-2">Offer & Onboarding</h3>
              <p className="text-muted-foreground text-sm">
                If there&apos;s a mutual fit, we&apos;ll extend an offer and work with you to ensure a smooth onboarding process as you join our team and begin contributing to our mission.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* No Openings Notice */}
      <section className="container mx-auto text-center">
        <h3 className="text-xl font-semibold mb-2">Don&apos;t see the right role?</h3>
        <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
          We&apos;re always interested in connecting with talented individuals. Send your resume and tell us how you could contribute to our team.
        </p>
        <Link 
          href="/contact"
          className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-2.5 text-primary-foreground shadow hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
        >
          Get in Touch
        </Link>
      </section>
    </div>
  );
} 