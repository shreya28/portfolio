import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import { PastelProviders } from "@/components/pastel/Providers";
import { site } from "@/content/site";
import "./pastel.css";

const serif = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap", axes: ["SOFT", "opsz"] });
const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });

const title = `${site.name} — Software Engineer · AI/ML · Full-Stack`;
const description =
  "Shreya Sudhakar — Computer Science undergraduate at SRMIST building AI/ML systems, full-stack software and reinforcement-learning research.";

export const metadata: Metadata = {
  ...(site.url ? { metadataBase: new URL(site.url) } : {}),
  title,
  description,
  applicationName: site.name,
  authors: [{ name: site.name }],
  openGraph: { type: "website", title, description, siteName: site.name, locale: "en_IN" },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#fffcf8",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function PastelLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="min-h-screen">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-cream"
        >
          Skip to content
        </a>
        <PastelProviders>{children}</PastelProviders>
      </body>
    </html>
  );
}
