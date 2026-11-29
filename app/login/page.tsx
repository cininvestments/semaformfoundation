import type { Metadata } from "next";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LoginClient from "@/components/LoginClient";

export const metadata: Metadata = {
  title: "Log In — Grant Swap by Semaform",
  description:
    "Sign in to Grant Swap as a Nonprofit Organization, Corporate Volunteer, or Funder.",
};

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F2]">
      <ScrollProgressBar />
      <Navbar />
      <main className="flex-1">
        <LoginClient />
      </main>
      <Footer />
    </div>
  );
}
