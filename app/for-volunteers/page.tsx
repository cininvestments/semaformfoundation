import type { Metadata } from "next";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ForVolunteersClient from "@/components/ForVolunteersClient";

export const metadata: Metadata = {
  title: "For Volunteers — Grant Swap by Semaform",
  description:
    "Share finance, grant writing, software, or governance skills with verified nonprofits across regions on Grant Swap.",
};

export default function ForVolunteersPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F2]">
      <ScrollProgressBar />
      <Navbar />
      <main className="flex-1">
        <ForVolunteersClient />
      </main>
      <Footer />
    </div>
  );
}
