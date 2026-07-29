import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://borobbq.vercel.app"),
  title: "Boro BBQ | Smoked BBQ, Catering & Events",
  description:
    "Boro BBQ serves fresh, wood-smoked barbecue from a local Murfreesboro food truck. Explore the menu and book catering or private events.",
  keywords: [
    "Boro BBQ",
    "Murfreesboro BBQ",
    "BBQ catering",
    "food truck catering",
    "Middle Tennessee barbecue",
  ],
  openGraph: {
    title: "Boro BBQ | Real Smoke. Fresh Food.",
    description:
      "Wood-smoked barbecue, food truck service, catering and private events across Middle Tennessee.",
    type: "website",
    locale: "en_US",
    alternateLocale: "es_US",
    images: ["/boro-bbq-logo.webp"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: "/boro-bbq-logo.webp",
    shortcut: "/boro-bbq-logo.webp",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#b9232d",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
