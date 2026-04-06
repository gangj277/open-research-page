import type { Metadata } from "next";
import { Source_Sans_3, Bitter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sourceSans = Source_Sans_3({
  variable: "--font-source",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const bitter = Bitter({
  variable: "--font-bitter",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "700", "900"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://open-research.dev"),
  title: "Open Research -- Your AI Research Director in the Terminal",
  description:
    "Open-source CLI agent that searches papers, critiques methodology, designs experiments, and drafts publications. Built for academic researchers who think in hypotheses, not functions. 14 tools, 11 research skills, federated search across arXiv, Semantic Scholar, and OpenAlex.",
  keywords: [
    "research agent",
    "AI research assistant",
    "literature review",
    "systematic review",
    "academic research",
    "paper search",
    "arXiv",
    "Semantic Scholar",
    "OpenAlex",
    "open source",
    "terminal agent",
    "methodology critique",
    "experiment design",
    "peer review response",
    "evidence synthesis",
  ],
  authors: [{ name: "Open Research" }],
  openGraph: {
    title: "Open Research -- Your AI Research Director in the Terminal",
    description:
      "From literature review to publication. An open-source AI agent that searches papers, critiques methodology, designs experiments, and drafts publications -- all from your local workspace.",
    url: "https://open-research.dev",
    siteName: "Open Research",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Open Research -- Your AI research director in the terminal",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Open Research -- Your AI Research Director in the Terminal",
    description:
      "Open-source CLI agent for academic researchers. 14 tools, 11 research skills, federated paper search. From literature review to publication.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${sourceSans.variable} ${bitter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
