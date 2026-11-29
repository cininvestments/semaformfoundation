import type { Metadata } from "next";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HowItWorksClient from "@/components/HowItWorksClient";

export const metadata: Metadata = {
  title: "How It Works — Grant Swap by Semaform",
  description:
    "See how Grant Swap connects nonprofit verification, geo-tagging, grant matching, corporate volunteers, milestone funding, and Handshake Summit.",
};

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F2]">
      <ScrollProgressBar />
      <Navbar />
      <main className="flex-1">
        <HowItWorksClient />
      </main>
      <Footer />
    </div>
  );
}
