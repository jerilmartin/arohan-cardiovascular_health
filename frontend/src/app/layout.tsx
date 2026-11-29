import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arohan – Cardiovascular Health Intelligence Platform",
  description: "AI-powered cardiovascular health assessment and risk intelligence platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        {/* TODO: Add shared Navbar / Sidebar layout shell */}
        {children}
      </body>
    </html>
  );
}
