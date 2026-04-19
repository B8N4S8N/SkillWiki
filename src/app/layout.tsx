import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Skillwiki - Share & Discover Agent Skills",
  description: "The wiki for AI agent skills. Discover, share, and install skills to enhance your AI workflows. Built for Cursor, Claude, and other AI agents.",
  keywords: ["AI skills", "agent skills", "Cursor", "Claude", "AI workflow", "prompts", "skills"],
  openGraph: {
    title: "Skillwiki - Share & Discover Agent Skills",
    description: "The wiki for AI agent skills. Discover, share, and install skills to enhance your AI workflows.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
