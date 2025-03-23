import Image from "next/image";
import Link from "next/link";
import { Mail, Linkedin, Twitter, Github } from "lucide-react";

interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
  socialLinks: {
    linkedin?: string;
    twitter?: string;
    github?: string;
    email?: string;
  };
}

const teamMembers: TeamMember[] = [
  {
    name: "Alex Morgan",
    role: "CEO & Founder",
    bio: "Alex founded ToolBoxX after experiencing firsthand the frustrations of complex file management. With over 15 years in software development, they're passionate about creating intuitive tools that simplify digital workflows.",
    image: "https://randomuser.me/api/portraits/men/32.jpg",
    socialLinks: {
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      email: "alex@toolboxx.com"
    }
  },
  {
    name: "Jamie Chen",
    role: "CTO",
    bio: "Jamie leads our engineering team with expertise in cloud infrastructure and performance optimization. Prior to ToolBoxX, they led development teams at major tech companies, focusing on scalable solutions.",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
    socialLinks: {
      linkedin: "https://linkedin.com",
      github: "https://github.com",
      email: "jamie@toolboxx.com"
    }
  },
  {
    name: "Sam Wilson",
    role: "Head of Product",
    bio: "Sam brings a user-centered approach to product development, ensuring our tools meet real-world needs. With a background in UX design and product management, they're dedicated to creating seamless experiences.",
    image: "https://randomuser.me/api/portraits/men/22.jpg",
    socialLinks: {
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      email: "sam@toolboxx.com"
    }
  },
  {
    name: "Priya Patel",
    role: "Lead Developer",
    bio: "Priya is the architect behind many of our core file processing algorithms. Her expertise in efficient data manipulation and transformation has been instrumental in creating our high-performance tools.",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
    socialLinks: {
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      email: "priya@toolboxx.com"
    }
  },
  {
    name: "Michael Thompson",
    role: "UX/UI Designer",
    bio: "Michael crafts the intuitive interfaces that make our tools accessible to users of all technical levels. He combines aesthetics with functionality to create experiences that are both beautiful and efficient.",
    image: "https://randomuser.me/api/portraits/men/67.jpg",
    socialLinks: {
      twitter: "https://twitter.com",
      linkedin: "https://linkedin.com",
      email: "michael@toolboxx.com"
    }
  },
  {
    name: "Sofia Rodriguez",
    role: "Customer Success Manager",
    bio: "Sofia ensures our users get the most from ToolBoxX through dedicated support and educational resources. Her background in technical education makes her perfect for helping users unlock the full potential of our platform.",
    image: "https://randomuser.me/api/portraits/women/33.jpg",
    socialLinks: {
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      email: "sofia@toolboxx.com"
    }
  }
];

export default function TeamPage() {
  return (
    <div className="py-12 sm:py-16 md:py-20 space-y-16">
      {/* Hero Section */}
      <section className="container mx-auto space-y-6 text-center">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold">
          Meet Our <span className="text-primary">Team</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          The passionate people behind ToolBoxX who are committed to simplifying file management
        </p>
      </section>

      {/* Team Vision */}
      <section className="container mx-auto">
        <div className="bg-slate-50 rounded-2xl p-8 md:p-12 text-center max-w-4xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Our Team Philosophy</h2>
          <p className="text-lg text-muted-foreground">
            At ToolBoxX, we believe that diverse perspectives lead to better products. Our team brings together expertise from various backgrounds, united by a shared mission to simplify digital workflows for everyone.
          </p>
        </div>
      </section>

      {/* Team Members */}
      <section className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {teamMembers.map((member, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm overflow-hidden border border-slate-200 transition-all hover:shadow-md hover:border-primary/20">
              <div className="aspect-[4/3] relative bg-slate-100">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-bold">{member.name}</h3>
                  <p className="text-primary font-medium">{member.role}</p>
                </div>
                <p className="text-muted-foreground text-sm">{member.bio}</p>
                <div className="flex space-x-3 pt-2">
                  {member.socialLinks.linkedin && (
                    <a 
                      href={member.socialLinks.linkedin} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-primary transition-colors"
                      aria-label={`${member.name}'s LinkedIn`}
                    >
                      <Linkedin size={18} />
                    </a>
                  )}
                  {member.socialLinks.twitter && (
                    <a 
                      href={member.socialLinks.twitter} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-primary transition-colors"
                      aria-label={`${member.name}'s Twitter`}
                    >
                      <Twitter size={18} />
                    </a>
                  )}
                  {member.socialLinks.github && (
                    <a 
                      href={member.socialLinks.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-primary transition-colors"
                      aria-label={`${member.name}'s GitHub`}
                    >
                      <Github size={18} />
                    </a>
                  )}
                  {member.socialLinks.email && (
                    <a 
                      href={`mailto:${member.socialLinks.email}`} 
                      className="text-slate-400 hover:text-primary transition-colors"
                      aria-label={`Email ${member.name}`}
                    >
                      <Mail size={18} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Join Us Section */}
      <section className="container mx-auto bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl p-8 md:p-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold">Join Our Team</h2>
            <p className="text-muted-foreground">
              We&apos;re always looking for talented individuals who are passionate about creating great software. If you&apos;re excited about simplifying complex problems and building tools that help people work more efficiently, we&apos;d love to hear from you.
            </p>
            <div className="pt-2">
              <Link 
                href="/careers" 
                className="inline-flex items-center justify-center rounded-md bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
              >
                View Open Positions
              </Link>
            </div>
          </div>
          <div className="flex justify-center md:justify-end">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 max-w-sm">
              <h3 className="text-lg font-semibold mb-2">What We Value</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Problem solvers who think outside the box</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Empathy for users of all technical backgrounds</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Passion for creating intuitive, efficient software</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Dedication to quality and continuous improvement</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-primary mt-1">•</span>
                  <span>Collaborative mindset and strong communication skills</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
} 