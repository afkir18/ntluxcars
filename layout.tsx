import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: {
    default: "NT LUX CARS | Luxury Car Rental Morocco",
    template: "%s | NT LUX CARS",
  },
  description: "Premium luxury car rental in Morocco. Rent Mercedes, BMW, Porsche, Range Rover in Marrakech, Casablanca, Agadir, Tangier & Rabat. Best prices, instant booking.",
  keywords: [
    "location voiture maroc",
    "location voiture marrakech",
    "luxury car rental morocco",
    "rent car casablanca",
    "location voiture luxe maroc",
    "car rental agadir",
    "location voiture tanger",
    "luxury car rental rabat",
    "premium car hire morocco",
    "mercedes rental marrakech",
    "range rover rental casablanca",
    "porsche rental morocco",
  ],
  authors: [{ name: "NT LUX CARS" }],
  creator: "NT LUX CARS",
  publisher: "NT LUX CARS",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["fr_FR", "ar_MA"],
    url: "https://ntluxcars.com",
    siteName: "NT LUX CARS",
    title: "NT LUX CARS | Luxury Car Rental Morocco",
    description: "Premium luxury car rental in Morocco. Rent Mercedes, BMW, Porsche, Range Rover in Marrakech, Casablanca, Agadir, Tangier & Rabat.",
    images: [
      {
        url: "https://ntluxcars.com/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "NT LUX CARS - Luxury Car Rental Morocco",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NT LUX CARS | Luxury Car Rental Morocco",
    description: "Premium luxury car rental in Morocco. Rent Mercedes, BMW, Porsche, Range Rover.",
    images: ["https://ntluxcars.com/og-image.jpg"],
    creator: "@ntluxcars",
  },
  alternates: {
    canonical: "https://ntluxcars.com",
    languages: {
      "en-US": "https://ntluxcars.com/en",
      "fr-FR": "https://ntluxcars.com/fr",
      "ar-MA": "https://ntluxcars.com/ar",
    },
  },
  verification: {
    google: "your-google-verification-code",
  },
  category: "automotive",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" dir="ltr">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <meta name="theme-color" content="#0B0B0B" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5" />
      </head>
      <body className={`${poppins.variable} font-poppins antialiased bg-black text-white`}>
        {children}
      </body>
    </html>
  );
}
