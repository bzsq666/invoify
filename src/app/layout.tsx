import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Toaster } from "react-hot-toast";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: "Invoify - Smart Invoicing for Freelancers",
    template: "%s | Invoify",
  },
  description:
    "Create beautiful invoices in seconds. Free invoice generator for freelancers and small businesses. Download PDF, track payments, and get paid faster.",
  keywords: ["invoice", "invoice generator", "freelance", "billing", "PDF invoice"],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Invoify",
    title: "Invoify - Smart Invoicing for Freelancers",
    description: "Create beautiful invoices in seconds. Free invoice generator for freelancers and small businesses.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Invoify - Smart Invoicing for Freelancers",
    description: "Create beautiful invoices in seconds. Free invoice generator for freelancers and small businesses.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} antialiased text-gray-900 bg-white`}>
        {children}
        <Toaster position="top-right" />
      </body>
    </html>
  );
}
