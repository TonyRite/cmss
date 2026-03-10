import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "CMSS | Centre for Maritime Safety and Security in Tanzania",
    template: "%s | CMSS Tanzania",
  },
  description:
    "A registered non-governmental organization working to promote safety, security, and sustainability across Tanzania's marine and inland waters.",
  keywords: [
    "CMSS",
    "maritime safety",
    "Tanzania",
    "ocean",
    "security",
    "marine",
    "NGO",
    "Dar es Salaam",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://cmss.or.tz",
    siteName: "CMSS Tanzania",
    title: "Centre for Maritime Safety and Security in Tanzania",
    description:
      "Advancing maritime safety, security, and environmental stewardship across Tanzania's marine and inland waters.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body className={`${inter.variable} antialiased`}>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
