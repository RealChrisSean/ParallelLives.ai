import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Parallel Lives — See your future before you live it",
  description: "What if you could explore multiple lives before living them? Enter a decision. See how it plays out. Choose with clarity.",
  openGraph: {
    title: "Parallel Lives",
    description: "What if you could explore multiple lives before living them?",
    url: "https://parallellives.ai",
    siteName: "Parallel Lives",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Parallel Lives",
    description: "What if you could explore multiple lives before living them?",
    creator: "@ChrisSean",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
