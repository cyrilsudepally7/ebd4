import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Enterprise Business Data | Workday Consulting That Reduces Risk",
  description:
    "Trusted Workday consulting for enterprise organizations. 20+ years of experience in implementation, testing, audit, and compliance services.",
  keywords:
    "Workday consulting, enterprise Workday, Workday implementation, Workday testing, audit compliance, risk management",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
