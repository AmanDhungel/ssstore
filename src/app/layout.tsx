import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://ssstoreandsuppliers.com.np";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "SS Store and Suppliers | CCTV & Security Camera Experts, Bardibas",
    template: "%s | SS Store and Suppliers",
  },
  description:
    "SS Store and Suppliers is Bardibas, Mahottari's trusted CCTV and security camera dealer — sales, installation, and maintenance of CC cameras, DVR/NVR systems, and complete surveillance solutions across Nepal.",
  keywords: [
    "SS Store and Suppliers",
    "CCTV Bardibas",
    "CC camera Mahottari",
    "CCTV Nepal",
    "security camera installation Nepal",
    "Bardibas CCTV dealer",
    "IP camera Nepal",
    "DVR NVR Nepal",
  ],
  authors: [{ name: "SS Store and Suppliers" }],
  openGraph: {
    title: "SS Store and Suppliers | CCTV & Security Camera Experts, Bardibas",
    description:
      "Trusted CCTV and security camera sales, installation, and support in Bardibas, Mahottari, Nepal.",
    url: siteUrl,
    siteName: "SS Store and Suppliers",
    locale: "en_NP",
    type: "website",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jakarta.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        {children}
      </body>
    </html>
  );
}
