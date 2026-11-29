import type { Metadata } from "next";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GetStartedClient from "@/components/GetStartedClient";

export const metadata: Metadata = {
  title: "Get Started — Grant Swap by Semaform",
  description:
    "Create a free Grant Swap profile as a Nonprofit Organization, Corporate Volunteer, or Funder.",
};

export default function GetStartedPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F2]">
      <ScrollProgressBar />
      <Navbar />
      <main className="flex-1">
        <GetStartedClient />
      </main>
      <Footer />
    </div>
  );
}
