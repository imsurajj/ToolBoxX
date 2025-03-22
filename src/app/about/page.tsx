import { 
  Users, 
  Award, 
  Target, 
  Rocket
} from "lucide-react";
import Image from "next/image";

export default function AboutPage() {
  return (
    <div className="py-12 sm:py-16 md:py-20 space-y-16">
      {/* Hero Section */}
      <section className="container mx-auto space-y-6 text-center">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold">
          About <span className="text-primary">ToolBoxX</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Simplifying file management for everyone with powerful, intuitive tools
        </p>
      </section>

      {/* Our Story */}
      <section className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-2xl md:text-3xl font-bold">Our Story</h2>
            <p className="text-muted-foreground">
              ToolBoxX was founded in 2023 with a simple mission: to make file management and transformation accessible to everyone. What started as a side project to solve our own file management challenges quickly evolved into a comprehensive suite of tools used by thousands worldwide.
            </p>
            <p className="text-muted-foreground">
              We believe that powerful file management shouldn&apos;t require technical expertise or expensive software. Our platform brings enterprise-grade file tools to individuals, small businesses, and educational institutions in an intuitive, user-friendly interface.
            </p>
          </div>
          <div className="relative h-64 md:h-full rounded-xl overflow-hidden shadow-lg">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-indigo-50 flex items-center justify-center">
              <Image 
                src="/favicon.svg"
                width={120}
                height={120}
                alt="ToolBoxX Logo"
                className="opacity-90"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="bg-slate-50 py-16">
        <div className="container mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-2xl md:text-3xl font-bold">Our Mission</h2>
            <p className="text-muted-foreground">
              To empower users with intuitive tools that simplify file management and transformation, saving time and reducing complexity in their digital workflows.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                  <path d="M2 4h20v16H2z"></path>
                  <path d="M2 12h20"></path>
                  <path d="M12 4v16"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Simplicity</h3>
              <p className="text-muted-foreground">We believe that powerful tools should be simple to use. Our interface is designed to be intuitive and accessible to everyone, regardless of technical background.</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Efficiency</h3>
              <p className="text-muted-foreground">We&apos;re committed to creating tools that save you time and effort. Our solutions are built to handle complex tasks with minimal input, freeing you to focus on what matters.</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"></path>
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-2">Security</h3>
              <p className="text-muted-foreground">Your files and data security are our top priority. We process files locally when possible and implement robust security measures to protect your information.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="container mx-auto space-y-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Our Values</h2>
          <p className="text-muted-foreground">
            The principles that guide our decision-making and product development
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-primary font-bold">1</span>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">User-Centered Design</h3>
              <p className="text-muted-foreground">We develop our products with a focus on real user needs and workflows, continuously gathering feedback to improve the experience.</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-primary font-bold">2</span>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Continuous Innovation</h3>
              <p className="text-muted-foreground">We&apos;re committed to evolving our platform with new features and improvements that anticipate and address emerging needs.</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-primary font-bold">3</span>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Transparency</h3>
              <p className="text-muted-foreground">We believe in clear communication about how our tools work and what we do with your data, fostering trust through honesty.</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-primary font-bold">4</span>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-2">Accessibility</h3>
              <p className="text-muted-foreground">We strive to make our tools accessible to users of all abilities, ensuring that everyone can benefit from powerful file management.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl p-8 md:p-12">
        <div className="container mx-auto text-center space-y-6">
          <h2 className="text-2xl md:text-3xl font-bold">Ready to transform how you manage files?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join thousands of users who&apos;ve simplified their file management with ToolBoxX
          </p>
          <div className="pt-4">
            <a href="/tools" className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-3 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring">
              Explore Our Tools
            </a>
          </div>
        </div>
      </section>
    </div>
  );
} 