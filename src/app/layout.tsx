import type { Metadata } from "next";
import { Sora, Inter } from "next/font/google";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kiran Pandey | B.Tech Data Science | Aspiring Full Stack Developer",
  description:
    "Portfolio of Kiran Pandey – B.Tech Data Science student at Vasavi College of Engineering. Aspiring full-stack developer with expertise in Next.js, Node.js, Java, Python, and data engineering.",
  openGraph: {
    title: "Kiran Pandey | Full Stack Developer & Data Science Student",
    description:
      "Explore the portfolio of Kiran Pandey – projects, skills, education timeline, and achievements.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${sora.variable} ${inter.variable}`}>{children}</body>
    </html>
  );
}
