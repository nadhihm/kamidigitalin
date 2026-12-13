import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import ClientProviders from "@/components/ClientProviders";

export const metadata: Metadata = {
  title: "KamiGroup — KamiPhotoin, KamiDigitalin & Kamindustri",
  description: "Portal resmi KamiGroup: sewa photobooth KamiPhotoin, produk digital & asistensi riset KamiDigitalin, serta solusi sistem industri Kamindustri.",
  keywords: ["KamiGroup", "KamiPhotoin", "KamiDigitalin", "Kamindustri", "sewa photobooth", "aplikasi premium", "jasa website", "sistem industri"],
  authors: [{ name: "KamiGroup" }],
  openGraph: {
    title: "KamiGroup — KamiPhotoin, KamiDigitalin & Kamindustri",
    description: "Portal resmi KamiGroup untuk layanan event photobooth, produk digital & website, serta kebutuhan sistem industri.",
    url: "https://kamigroup.vercel.app/",
    siteName: "KamiGroup",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className="bg-white text-slate-900 antialiased font-sans selection:bg-brand-500 selection:text-white">
        <ClientProviders>{children}</ClientProviders>
        <Analytics />
      </body>
    </html>
  );
}
