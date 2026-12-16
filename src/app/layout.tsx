import type { Metadata } from "next";
import { Lato } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const lato = Lato({
  variable: "--font-lato",
  weight: ["400", "700"],
  subsets: ["latin", "latin-ext"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nguyentamthang.vercel.app"),
  title: "Nguyen Tam Thang | AI Research & Engineering",
  description: "Computer Science student at HCMUT researching Hallucination in Vision–Language Models and independently building RAG and recommendation systems.",
  applicationName: "Nguyen Tam Thang Portfolio",
  authors: [{ name: "Nguyen Tam Thang" }],
  creator: "Nguyen Tam Thang",
  publisher: "Nguyen Tam Thang",
  keywords: ["Vision–Language Models", "VLM Hallucination", "Contrastive Decoding", "AI Engineering", "RAG", "Recommendation Systems", "Computer Science", "HCMUT", "Nguyen Tam Thang"],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Nguyen Tam Thang | AI Research & Engineering",
    description: "Researching Hallucination in Vision–Language Models and building RAG and recommendation systems.",
    type: "website",
    url: "/",
    siteName: "Nguyen Tam Thang Portfolio",
    images: [
      {
        url: "/portfolio-preview-current.jpg",
        width: 1440,
        height: 590,
        alt: "Nguyen Tam Thang portfolio home page",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nguyen Tam Thang | AI Research & Engineering",
    description: "Researching Hallucination in Vision–Language Models and building RAG and recommendation systems.",
    images: ["/portfolio-preview-current.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try { document.documentElement.classList.toggle("dark", localStorage.getItem("portfolio-theme") === "dark"); } catch {}`,
          }}
        />
      </head>
      <body
        className={`${lato.variable} font-sans antialiased bg-background text-foreground selection:bg-primary/20 selection:text-foreground min-h-screen flex flex-col`}
      >
        <Navbar />
        <main className="flex-1 w-full flex flex-col items-center">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
