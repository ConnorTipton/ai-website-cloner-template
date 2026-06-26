import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

// Self-hosted display serifs extracted from nvgallery.com.
const atacama = localFont({
  variable: "--font-atacama",
  src: "../../public/fonts/Atacama-ExtraCondensed.woff2",
  display: "swap",
});

const atacamaContrast = localFont({
  variable: "--font-atacama-contrast",
  src: "../../public/fonts/Atacama-ExtraCondContrast.woff2",
  display: "swap",
});

export const metadata: Metadata = {
  title: "NV Gallery | Mobilier design & décoration contemporaine",
  description:
    "Meubles & accessoires de maison design et tendance - qualité à prix accessible ! Apportez du style, de la modernité et de l'élégance à votre maison.",
  icons: {
    icon: "/seo/icon.png",
    apple: "/seo/icon.png",
  },
  openGraph: {
    type: "website",
    siteName: "NV Gallery",
    locale: "fr_FR",
    title: "NV Gallery | Mobilier design & décoration contemporaine",
    description:
      "Meubles & accessoires de maison design et tendance - qualité à prix accessible !",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${dmSans.variable} ${atacama.variable} ${atacamaContrast.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
