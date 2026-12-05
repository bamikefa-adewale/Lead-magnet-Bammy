import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Is Your App Ready for Real Users? — 20-Point Backend Readiness Checklist",
  description:
    "A 20-Point Backend Readiness Checklist for Startup Founders by Bamikefa Adewale. Identify important backend issues before launching your Lovable, v0, or custom app to real users.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
