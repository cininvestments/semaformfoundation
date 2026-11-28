import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Grant Swap by Semaform — Find funding for your mission",
  description: "Make room for the work that matters.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bodyFont bg-[#FAF8F2] antialiased selection:bg-[#D4F07D] selection:text-[#153f2b] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
