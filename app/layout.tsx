import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GraphSpace - Hyper-Advanced 3D Graphing Calculator",
  description: "The future of mathematical visualization. A stunning 3D graphing calculator with AI copilot for university-level mathematics.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
