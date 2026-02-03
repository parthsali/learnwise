import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "LearnWise AI Tutor | Interactive Learning with Generative UI",
  description: "Your AI-powered learning companion. Ask anything and get interactive visualizations, quizzes, and explanations powered by Tambo Generative UI.",
  keywords: ["AI tutor", "learning", "education", "generative UI", "interactive learning", "Tambo"],
  authors: [{ name: "LearnWise Team" }],
  openGraph: {
    title: "LearnWise AI Tutor",
    description: "Interactive learning powered by AI and Generative UI",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
