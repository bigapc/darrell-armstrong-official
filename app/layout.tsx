import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import VisitorTracker from "@/components/VisitorTracker";

export const metadata: Metadata = {
  title: "Darrell Armstrong Official | Powered by Armstrong Pack Company",
  description:
    "Books, apparel, accessories, book trailers, and inspiration from Darrell Armstrong. Powered by Armstrong Pack Company.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <VisitorTracker />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
