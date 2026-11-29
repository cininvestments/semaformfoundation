import type { Metadata } from "next";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ForFundersClient from "@/components/ForFundersClient";

export const metadata: Metadata = {
  title: "For Funders — Grant Swap by Semaform",
  description:
    "Review geo-matched nonprofit applications, release staged milestone funding with evidence, and track outcomes on Grant Swap.",
};

export default function ForFundersPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F2]">
      <ScrollProgressBar />
      <Navbar />
      <main className="flex-1">
        <ForFundersClient />
      </main>
      <Footer />
    </div>
  );
}
