import type { Metadata } from "next";
import "./globals.css";

const title = "WebFlex: digital solutions, software, AI and automation";
const description = "WebFlex is a founder-led studio building websites, software, automation and AI solutions. From ideas to impact.";
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title, description,
  openGraph: { title, description, type: "website" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,300..600;1,6..72,300..600&family=Schibsted+Grotesk:wght@400..700&display=swap" /></head>
      <body>{children}</body>
    </html>
  );
}
