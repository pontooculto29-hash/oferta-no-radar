import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const montserrat = localFont({
  src: "./fonts/Montserrat-Variable.ttf",
  variable: "--font-montserrat",
  display: "swap",
  weight: "100 900",
});

const anton = localFont({
  src: "./fonts/Anton-Regular.ttf",
  variable: "--font-anton",
  display: "swap",
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Oferta no Radar | Ofertas encontradas para você",
    template: "%s | Oferta no Radar",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "ofertas",
    "achadinhos",
    "descontos",
    "promoções",
    "Oferta no Radar",
  ],
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: "/",
    siteName: siteConfig.name,
    title: "Ofertas encontradas para você!",
    description: siteConfig.description,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Oferta no Radar — achadinhos e descontos selecionados",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ofertas encontradas para você!",
    description: siteConfig.description,
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#151515",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${montserrat.variable} ${anton.variable}`}
    >
      <body className="min-h-screen bg-brand-black font-sans text-white antialiased">
        {children}
      </body>
    </html>
  );
}
