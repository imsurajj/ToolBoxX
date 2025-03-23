import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import { FileProvider } from "@/lib/context/FileContext";
import { DashboardNavbar } from "@/components/dashboard/DashboardNavbar";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import { PageTransition } from "@/components/ui/PageTransition";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import Footer from "@/components/Footer";
import AnnouncementBar from "@/components/AnnouncementBar";
import { MainContentWrapper } from "@/components/MainContentWrapper";
import { Analytics } from "@vercel/analytics/react";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ToolBoxX - Modern Tool Management Solution",
  description: "Transform, optimize, and organize your files with our powerful suite of tools",
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.ico', type: 'image/x-icon' }
    ],
    shortcut: { url: '/favicon.svg', type: 'image/svg+xml' },
    apple: { url: '/apple-icon.svg', type: 'image/svg+xml' }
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
            <div className="min-h-screen flex flex-col">
              <AnnouncementBar />
              <DashboardNavbar />
              <MainContentWrapper>
                <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-12 max-w-7xl">
                  <PageTransition>
                    {children}
                  </PageTransition>
                </div>
              </MainContentWrapper>
              <Footer />
              <ScrollToTop />
            </div>
          </FileProvider>
          <Toaster />
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
  );
}
