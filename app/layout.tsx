import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nexaurro ? Digital Services for Growth",
  description:
    "Nexaurro provides digital marketing, website development, UI/UX design, and business solutions to accelerate your growth.",
  openGraph: {
    title: "Nexaurro ? Digital Services for Growth",
    description:
      "Digital marketing, website development, UI/UX design, and business solutions.",
    type: "website",
    url: "https://agentic-404c6d28.vercel.app",
    siteName: "Nexaurro",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexaurro ? Digital Services for Growth",
    description:
      "Digital marketing, website development, UI/UX design, and business solutions.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
