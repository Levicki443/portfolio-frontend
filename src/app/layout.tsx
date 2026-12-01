import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/context/ThemeContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";
import { profileData } from "@/data/profile";

export const metadata: Metadata = {
  metadataBase: new URL("https://ouattara-ali.vercel.app"),
  title: {
    default: `${profileData.fullName} | ${profileData.title}`,
    template: `%s | ${profileData.fullName}`,
  },
  description: `${profileData.signature} - Portfolio professionnel de ${profileData.fullName}, Développeur Web et futur Développeur Full Stack basé à ${profileData.location.city}.`,
  keywords: [
    "OUATTARA ALI",
    "Développeur Web",
    "Développeur Full Stack",
    "Création de sites web",
    "Développement d'applications web",
    "Solutions numériques",
    "Création de boutiques e-commerce",
    "Abidjan",
    "Côte d'Ivoire",
  ],
  authors: [{ name: profileData.fullName, url: "https://ouattara-ali.vercel.app" }],
  creator: profileData.fullName,
  openGraph: {
    type: "website",
    locale: "fr_FR",
    url: "https://ouattara-ali.vercel.app",
    title: `${profileData.fullName} | Portfolio Professionnel`,
    description: profileData.signature,
    siteName: `Portfolio ${profileData.fullName}`,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" suppressHydrationWarning>
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body className="flex flex-col min-h-screen antialiased bg-surface-primary text-content-primary">
        <ThemeProvider>
          <ScrollProgressBar />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
