import { Josefin_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/header";

const josefinSans = Josefin_Sans({
  subsets: ["latin"],
  variable: "--font-josefin",
  display: "swap",
  preload: true,
  weight: ["300", "400", "600", "700"],
});

export const metadata = {
  manifest: "/manifest.json",
  metadataBase: new URL("https://nurtwlagos.ng"),
  title: {
    default: "NURTW Lagos — National Union of Road Transport Workers",
    template: "%s | NURTW Lagos",
  },
  description:
    "Official platform for NURTW Lagos State. News, announcements, welfare services, and member information for road transport workers across Lagos.",
  keywords: [
    "NURTW Lagos",
    "National Union of Road Transport Workers",
    "Lagos transport union",
    "transport workers Nigeria",
    "union welfare Lagos",
  ],
  authors: [{ name: "NURTW Lagos State Council" }],
  creator: "NURTW Lagos",
  publisher: "NURTW Lagos State Council",

  openGraph: {
    type: "website",
    locale: "en_NG",
    url: "https://nurtwlagos.ng",
    siteName: "NURTW Lagos",
    title: "NURTW Lagos — National Union of Road Transport Workers",
    description:
      "News, announcements, and member services for NURTW Lagos transport workers.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "NURTW Lagos",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "NURTW Lagos",
    description: "Official platform for NURTW Lagos State transport workers.",
    images: ["/og-image.png"],
  },

  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${josefinSans.variable} h-full`}>
      <body
        className="min-h-full flex flex-col"
        suppressHydrationWarning={true}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
