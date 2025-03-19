import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import { FileProvider } from "@/lib/context/FileContext";
import { DashboardNavbar } from "@/components/dashboard/DashboardNavbar";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import { PageTransition } from "@/components/ui/PageTransition";
import { ThemeProvider } from "@/components/ui/ThemeProvider";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ToolBoxX - Modern Tool Management Solution",
  description: "Transform, optimize, and organize your files with our powerful suite of tools",
  icons: {
    icon: [
      { url: '/logo.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico' }
    ],
    apple: { url: '/apple-icon.png', type: 'image/png' }
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
          <FileProvider>
            <div className="min-h-screen">
              <DashboardNavbar />
              <main className="pt-16 w-full min-h-screen">
                <div className="container mx-auto p-4 md:p-6">
                  <PageTransition>
                    {children}
                  </PageTransition>
                </div>
              </main>
              <ScrollToTop />
            </div>
          </FileProvider>
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
