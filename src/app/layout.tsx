import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Portfolio - Software & Data Engineer",
  description: "Expert en Software Engineering et Data Engineering. Architecte de solutions modernes, plateformes de données cloud et intégration IA.",
  keywords: ["Software Engineering", "Data Engineering", "AI", "Cloud", "Architecture", "Full Stack"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="dark">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
