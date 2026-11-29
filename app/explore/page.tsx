import type { Metadata } from "next";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ExploreGrantsClient from "@/components/ExploreGrantsClient";

export const metadata: Metadata = {
  title: "Explore Grants — Grant Swap by Semaform",
  description:
    "Search and filter grant opportunities by region, sector, and status with simulated matching indicators.",
};

export default function ExplorePage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F2]">
      <ScrollProgressBar />
      <Navbar />
      <main className="flex-1">
        <ExploreGrantsClient />
      </main>
      <Footer />
    </div>
  );
}
