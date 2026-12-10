import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import { HydraulicRippleProvider } from "@/components/ui/HydraulicRippleProvider";
import { AppHydration } from "@/components/system/AppHydration";
import { CatalogProvider } from "@/components/system/CatalogProvider";
import { PageViewTracker } from "@/components/system/PageViewTracker";
import { SITE } from "@/lib/site";

const plexSans = localFont({
  src: [
    { path: "./fonts/ibm-plex-sans-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/ibm-plex-sans-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/ibm-plex-sans-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/ibm-plex-sans-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-plex-sans",
  display: "swap",
});

const plexCondensed = localFont({
  src: [
    { path: "./fonts/ibm-plex-sans-condensed-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "./fonts/ibm-plex-sans-condensed-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "./fonts/ibm-plex-sans-condensed-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "./fonts/ibm-plex-sans-condensed-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-plex-condensed",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Prodelec | Soluciones de Ingeniería para Redes de Agua, Saneamiento y Gas",
    template: "%s | Prodelec",
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [
    "Prodelec",
    "cajas de conexión",
    "abrazaderas de derivación",
    "abrazaderas de reparación",
    "productos para agua potable",
    "redes de saneamiento",
    "polímeros de ingeniería",
    "ISO 9001",
  ],
  openGraph: {
    type: "website",
    siteName: SITE.name,
    title: "Prodelec | Productos y soluciones para redes de agua, saneamiento y gas",
    description: SITE.description,
    locale: "es_AR",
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
      lang="es"
      className={`${plexSans.variable} ${plexCondensed.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <AppHydration />
        <HydraulicRippleProvider />
        <PageViewTracker />
        <CatalogProvider>
          <Navbar />
          <main className="flex-1 flex flex-col">
            {children}
          </main>
          <Footer />
          <CartDrawer />
        </CatalogProvider>
      </body>
    </html>
  );
}
