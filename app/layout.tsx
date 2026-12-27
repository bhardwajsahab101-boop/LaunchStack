import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#09090B",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://launchstack.in"),
  title: {
    default: "LaunchStack | Software Engineering, Vertical SaaS & AI Creative Studio",
    template: "%s | LaunchStack",
  },
  description:
    "LaunchStack engineers production vertical SaaS platforms—DentalOS and SchoolOS—custom software systems, and AI-assisted UGC video advertising for growing brands.",
  keywords: [
    "LaunchStack",
    "DentalOS",
    "SchoolOS",
    "UGC video ads",
    "LumeFlow Creative",
    "SaaS engineering studio",
    "dental clinic management software",
    "school administration ERP",
    "custom Next.js software development",
  ],
  authors: [{ name: "LaunchStack", url: "https://launchstack.in" }],
  creator: "LaunchStack",
  publisher: "LaunchStack",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "LaunchStack | Software Engineering, Vertical SaaS & AI Creative Studio",
    description:
      "Production vertical SaaS platforms (DentalOS & SchoolOS), custom fullstack engineering, and human-directed AI UGC video ads.",
    url: "https://launchstack.in",
    siteName: "LaunchStack",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LaunchStack | Software Engineering, Vertical SaaS & AI Creative Studio",
    description:
      "Production vertical SaaS platforms (DentalOS & SchoolOS), custom software engineering, and human-directed AI UGC video ads.",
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
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${cormorant.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-[#09090B] text-[#F5F2EB]" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
