import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieBar from "@/components/CookieBar";
import { SessionProvider } from "@/components/Providers";
import { SITE } from "@/lib/data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "RechnerOnlineKostenlos — Kostenlose Online-Rechner für Deutschland",
    template: "%s | RechnerOnlineKostenlos",
  },
  description:
    "Kostenlose Online-Rechner: Brutto-Netto, Prozent, Mehrwertsteuer, Arbeitszeit und Taschenrechner — schnell, genau und ohne Anmeldung, direkt im Browser.",
  keywords: [
    "Online Rechner",
    "Brutto Netto Rechner",
    "Prozentrechner",
    "Mehrwertsteuer Rechner",
    "Arbeitszeitrechner",
    "Taschenrechner online",
  ],
  authors: [{ name: SITE.inhaber }],
  robots: { index: true, follow: true },
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: SITE.name,
    url: SITE.url,
    images: [
      {
        url: `${SITE.url}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "RechnerOnlineKostenlos — Kostenlose Online-Rechner für Deutschland",
      },
    ],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a1931",
};

/** Theme vor dem ersten Paint setzen (kein Flackern). Standard: hell (Navy Blue Demo). */
const themeScript = `(function(){try{var t=localStorage.getItem('rok-theme');if(t==='dark'){document.documentElement.classList.add('dark')}else{document.documentElement.classList.remove('dark')}}catch(e){document.documentElement.classList.remove('dark')}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="flex min-h-full flex-col bg-[#f6fafd] text-navy-900 dark:bg-navy-900 dark:text-white">
        <SessionProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <CookieBar />
        </SessionProvider>
      </body>
    </html>
  );
}
