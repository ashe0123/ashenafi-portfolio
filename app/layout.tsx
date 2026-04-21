import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ashenafi Minaye Ashager | Full Stack Developer",
  description: "Full Stack Developer & Software Engineer specializing in Next.js, Node.js, and PostgreSQL. Building scalable web applications and innovative solutions.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="antialiased">{children}</body>
    </html>
  );
}
