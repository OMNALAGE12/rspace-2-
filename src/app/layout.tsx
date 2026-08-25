import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";

export const metadata: Metadata = {
  title: "Rspace Infotech Pune — IT Training & Placement Institute",
  description:
    "Learn • Build • Get Hired. 100% Placement Assistance. AWS, Azure, DevOps, QA, Backend & AI-powered courses in Katraj, Pune.",
  keywords:
    "Rspace Infotech, IT training Pune, Azure Data Engineer, AWS Data Engineer, DevOps, placement assistance, Katraj",
  openGraph: {
    title: "Rspace Infotech Pune",
    description: "Industry-oriented IT training with AI integration & 100% placement assistance.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <ScrollProgress />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
