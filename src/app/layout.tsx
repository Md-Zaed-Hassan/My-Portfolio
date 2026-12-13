import type { Metadata } from "next";
import Script from "next/script";
import { Roboto } from "next/font/google";
import "@/app/globals.css";
import ResponsiveNav from "@/components/ResponsiveNav";

const roboto = Roboto({
  weight: ["400", "500", "700", "900"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://md-zaed-hassan.vercel.app"),
  title: {
    default: "Md. Zaed Hassan | Software Engineer",
    template: "%s | Md. Zaed Hassan",
  },
  description:
    "Portfolio of Md. Zaed Hassan, a software engineer and computer science graduate interested in enterprise applications, backend engineering, and AI/ML.",
  keywords: [
    "Md. Zaed Hassan",
    "Software Engineer",
    "Backend Engineering",
    "Enterprise Applications",
    "C#",
    ".NET",
    "AI",
    "Machine Learning",
  ],
  authors: [{ name: "Md. Zaed Hassan" }],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    title: "Md. Zaed Hassan | Software Engineer",
    description:
      "Software engineering, enterprise applications, AI/ML interests, and creative work.",
    images: [{ url: "/profile.jpg", alt: "Md. Zaed Hassan" }],
  },
  twitter: {
    card: "summary",
    title: "Md. Zaed Hassan | Software Engineer",
    description: "Software engineering, enterprise applications, and AI/ML interests.",
    images: ["/profile.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${roboto.className} min-h-screen antialiased`}>
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-NSFDN7YZWN" strategy="afterInteractive" />
        <Script id="portfolio-ga4" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          gtag("js", new Date());
          gtag("config", "G-NSFDN7YZWN", { allow_google_signals: false, allow_ad_personalization_signals: false });
        `}</Script>
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <ResponsiveNav />
        {children}
        <footer className="mx-auto max-w-6xl border-t border-white/10 px-5 py-7 text-sm text-slate-400 sm:px-8">
          © {new Date().getFullYear()} Md. Zaed Hassan · <a href="mailto:mdzaedhassansams@gmail.com" className="underline underline-offset-4 hover:text-white">Contact</a>
        </footer>
      </body>
    </html>
  );
}
