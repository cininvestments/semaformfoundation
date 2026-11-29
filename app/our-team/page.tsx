import type { Metadata } from "next";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import OurTeamClient from "@/components/OurTeamClient";

export const metadata: Metadata = {
  title: "Our Team — Grant Swap by Semaform",
  description:
    "Meet the leadership, operations, and strategy team behind Semaform Foundation and Grant Swap.",
};

export default function OurTeamPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F2]">
      <ScrollProgressBar />
      <Navbar />
      <main className="flex-1">
        <OurTeamClient />
      </main>
      <Footer />
    </div>
  );
}
