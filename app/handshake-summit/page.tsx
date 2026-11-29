import type { Metadata } from "next";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HandshakeHubClient from "@/components/HandshakeHubClient";

export const metadata: Metadata = {
  title: "Handshake Summit & Awards — Grant Swap by Semaform",
  description:
    "Explore Handshake COP, World Bank Meetings, CSW, UNGA, WEF, and Cannes Lions editions, submit nominations, join Deal Circles, and sponsor.",
};

export default function HandshakeSummitPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F2]">
      <ScrollProgressBar />
      <Navbar />
      <main className="flex-1">
        <HandshakeHubClient />
      </main>
      <Footer />
    </div>
  );
}
