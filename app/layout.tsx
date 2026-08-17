import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lakshmipriya D | Portfolio",
  description:
    "Portfolio of Lakshmipriya D, a B.Tech Information Technology graduate with experience in frontend development, Python, React.js and AI-driven applications.",
  keywords: [
    "Lakshmipriya D",
    "Frontend Developer",
    "Python Developer",
    "React Developer",
    "Portfolio",
    "Information Technology",
    "Tamil Nadu",
  ],
  authors: [
    {
      name: "Lakshmipriya D",
    },
  ],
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