import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Grant Swap by Semaform — Find funding for your mission",
  description:
    "Geo-matched grants, corporate volunteers, community campaigns, and the Handshake Summit & Awards by Semaform Foundation.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bodyFont bg-[#FAF8F2] text-[#153f2b] antialiased selection:bg-[#D4F07D] selection:text-[#153f2b] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
