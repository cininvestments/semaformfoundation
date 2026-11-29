import type { Metadata } from "next";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AboutClient from "@/components/AboutClient";

export const metadata: Metadata = {
  title: "About Us — Grant Swap by Semaform",
  description:
    "Learn about Semaform Foundation and Grant Swap—connecting verified nonprofits, corporate volunteers, funders, and Handshake Summit & Awards.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F2]">
      <ScrollProgressBar />
      <Navbar />
      <main className="flex-1">
        <AboutClient />
      </main>
      <Footer />
    </div>
  );
}
