import Image from "next/image";
import Link from "next/link";
import { 
  ArrowRight, 
  FileText, 
  ImageIcon, 
  Music, 
  Video, 
  Layers, 
  Zap, 
  Lock, 
  Globe, 
  Smartphone 
} from "lucide-react";

interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
  color: string;
}

const coreFeatures: Feature[] = [
  {
    title: "Document Conversion",
    description: "Convert documents between various formats including PDF, Word, Excel, and more with high fidelity and layout preservation.",
    icon: <FileText className="h-6 w-6" />,
    color: "bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-300"
  },
  {
    title: "Image Processing",
    description: "Transform, resize, and convert images between formats while maintaining quality. Support for JPG, PNG, SVG, WebP, and more.",
    icon: <ImageIcon className="h-6 w-6" />,
    color: "bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-300"
  },
  {
    title: "Audio Conversion",
    description: "Convert audio files between formats like MP3, WAV, AAC, and more with customizable quality settings.",
    icon: <Music className="h-6 w-6" />,
    color: "bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-300"
  },
  {
    title: "Video Processing",
    description: "Convert, compress, and extract from video files with support for MP4, MOV, AVI, and other popular formats.",
    icon: <Video className="h-6 w-6" />,
    color: "bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-300"
  },
  {
    title: "Batch Processing",
    description: "Process multiple files at once, saving time and effort when working with large collections of files.",
    icon: <Layers className="h-6 w-6" />,
    color: "bg-orange-100 text-orange-600 dark:bg-orange-900 dark:text-orange-300"
  },
  {
    title: "High Performance",
    description: "Fast processing times even for large files, with optimized algorithms for each file type transformation.",
    icon: <Zap className="h-6 w-6" />,
    color: "bg-yellow-100 text-yellow-600 dark:bg-yellow-900 dark:text-yellow-300"
  }
];

export default function FeaturesPage() {
  return (
    <div className="py-12 sm:py-16 md:py-20 space-y-16">
      {/* Hero Section */}
      <section className="container mx-auto space-y-6 text-center">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold">
          Powerful <span className="text-primary">Features</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
          Discover all the ways ToolBoxX can simplify your file management workflow
        </p>
      </section>

      {/* Core Features */}
      <section className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coreFeatures.map((feature, index) => (
            <div key={index} className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 transition-all hover:shadow-md hover:border-primary/20">
              <div className={`rounded-full ${feature.color} p-3 w-12 h-12 flex items-center justify-center mb-4`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Workflow Feature */}
      <section className="container mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              Streamlined Workflow
            </div>
            <h2 className="text-3xl font-bold">Intuitive, Drag-and-Drop Interface</h2>
            <p className="text-lg text-muted-foreground">
              Our modern interface makes file transformations simple. Just drag your files into the browser, select your options, and download the results.
            </p>
            <ul className="space-y-3">
              {[
                "No software installation required",
                "Simple, step-by-step processes",
                "Preview files before processing",
                "Customizable output settings"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <div className="rounded-full bg-primary/10 p-1 mt-0.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative h-80 rounded-xl overflow-hidden shadow-lg">
            <Image
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1170&auto=format&fit=crop"
              alt="Intuitive user interface"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* Security Feature */}
      <section className="bg-slate-50 py-16">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1 relative h-80 rounded-xl overflow-hidden shadow-lg">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-primary/5 flex items-center justify-center">
              <Lock className="h-24 w-24 text-primary/40" />
            </div>
          </div>
          <div className="space-y-6 order-1 lg:order-2">
            <div className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              Privacy & Security
            </div>
            <h2 className="text-3xl font-bold">Your Files, Your Control</h2>
            <p className="text-lg text-muted-foreground">
              We prioritize your data privacy and security. Most processing happens directly in your browser, and we don&apos;t store your files unnecessarily.
            </p>
            <ul className="space-y-3">
              {[
                "Client-side processing when possible",
                "SSL encryption for all transfers",
                "Automatic file deletion after processing",
                "No registration required for basic tools"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-2">
                  <div className="rounded-full bg-primary/10 p-1 mt-0.5">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Advanced Features */}
      <section className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Advanced Capabilities</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Go beyond basic file operations with our advanced features designed for professional users
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <Globe className="h-10 w-10 text-primary mb-4" />
            <h3 className="text-xl font-bold mb-2">Cloud Integration</h3>
            <p className="text-muted-foreground mb-4">
              Connect directly to your cloud storage services like Dropbox, Google Drive, and OneDrive for seamless workflow integration.
            </p>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>Import files from cloud storage</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>Save processed files directly to cloud</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>Process files without downloading locally</span>
              </li>
            </ul>
          </div>
          
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <Layers className="h-10 w-10 text-primary mb-4" />
            <h3 className="text-xl font-bold mb-2">API Access</h3>
            <p className="text-muted-foreground mb-4">
              Integrate our powerful file processing capabilities directly into your applications with our developer API.
            </p>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>RESTful API for all transformations</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>Webhook support for async processing</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>Comprehensive documentation & SDKs</span>
              </li>
            </ul>
          </div>
          
          <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
            <Smartphone className="h-10 w-10 text-primary mb-4" />
            <h3 className="text-xl font-bold mb-2">Mobile Optimization</h3>
            <p className="text-muted-foreground mb-4">
              Access and use our tools from any device with our responsive design and optimized mobile experience.
            </p>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>Fully responsive interface</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>Touch-optimized controls</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary">•</span>
                <span>Efficient for on-the-go file management</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Comparison with other solutions */}
      <section className="container mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">How We Compare</h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            See why users choose ToolBoxX over traditional desktop software and other online tools
          </p>
        </div>

        <div className="relative overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
          <table className="w-full text-sm text-left">
            <thead className="text-xs uppercase bg-slate-50">
              <tr>
                <th scope="col" className="px-6 py-4"></th>
                <th scope="col" className="px-6 py-4 text-center font-bold text-primary">ToolBoxX</th>
                <th scope="col" className="px-6 py-4 text-center">Desktop Software</th>
                <th scope="col" className="px-6 py-4 text-center">Other Online Tools</th>
              </tr>
            </thead>
            <tbody>
              <tr className="bg-white border-b">
                <th scope="row" className="px-6 py-4 font-medium whitespace-nowrap">
                  No Installation Required
                </th>
                <td className="px-6 py-4 text-center text-green-500">✓</td>
                <td className="px-6 py-4 text-center text-red-500">✗</td>
                <td className="px-6 py-4 text-center text-green-500">✓</td>
              </tr>
              <tr className="bg-white border-b">
                <th scope="row" className="px-6 py-4 font-medium whitespace-nowrap">
                  Works on Any Device
                </th>
                <td className="px-6 py-4 text-center text-green-500">✓</td>
                <td className="px-6 py-4 text-center text-red-500">✗</td>
                <td className="px-6 py-4 text-center text-green-500">✓</td>
              </tr>
              <tr className="bg-white border-b">
                <th scope="row" className="px-6 py-4 font-medium whitespace-nowrap">
                  Client-side Processing
                </th>
                <td className="px-6 py-4 text-center text-green-500">✓</td>
                <td className="px-6 py-4 text-center text-green-500">✓</td>
                <td className="px-6 py-4 text-center text-red-500">✗</td>
              </tr>
              <tr className="bg-white border-b">
                <th scope="row" className="px-6 py-4 font-medium whitespace-nowrap">
                  Processing Large Files
                </th>
                <td className="px-6 py-4 text-center text-green-500">✓</td>
                <td className="px-6 py-4 text-center text-green-500">✓</td>
                <td className="px-6 py-4 text-center text-red-500">✗</td>
              </tr>
              <tr className="bg-white border-b">
                <th scope="row" className="px-6 py-4 font-medium whitespace-nowrap">
                  Cloud Integration
                </th>
                <td className="px-6 py-4 text-center text-green-500">✓</td>
                <td className="px-6 py-4 text-center text-red-500">✗</td>
                <td className="px-6 py-4 text-center text-orange-500">Limited</td>
              </tr>
              <tr className="bg-white">
                <th scope="row" className="px-6 py-4 font-medium whitespace-nowrap">
                  No Subscription Required
                </th>
                <td className="px-6 py-4 text-center text-green-500">✓</td>
                <td className="px-6 py-4 text-center text-orange-500">Varies</td>
                <td className="px-6 py-4 text-center text-red-500">✗</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-2xl p-8 md:p-12">
        <div className="container mx-auto text-center space-y-6">
          <h2 className="text-2xl md:text-3xl font-bold">Ready to simplify your file management?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Start using our powerful tools today - no registration required for basic features
          </p>
          <div className="pt-4">
            <Link 
              href="/tools" 
              className="inline-flex items-center justify-center rounded-md bg-primary px-8 py-3 text-sm font-medium text-primary-foreground shadow hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            >
              Explore All Tools
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
} 