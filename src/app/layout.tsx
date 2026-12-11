import type { Metadata, Viewport } from "next";
import { Great_Vibes, Lora, Noto_Serif_Telugu } from "next/font/google";
import "./globals.css";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const greatVibes = Great_Vibes({
  variable: "--font-calligraphy",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const notoSerifTelugu = Noto_Serif_Telugu({
  variable: "--font-noto-serif-telugu",
  subsets: ["telugu"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sacred Union — Sai Vikash & Pavitra (Sherly) | Kotyada's Wedding Invitation",
  description:
    "With the blessings of Sri Kotyada Venkata Surya Satyanarayana & Smt. Padma, join us for the wedding of Sai Vikash & Pavitra (Sherly) on 18 December 2026 at Akshaya Convention, Visakhapatnam.",
  openGraph: {
    title: "Sacred Union — Sai Vikash & Pavitra (Sherly)",
    description:
      "Traditional South Indian Wedding Invitation — 18 December 2026, Akshaya Convention, Visakhapatnam.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFF5DF",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${lora.variable} ${greatVibes.variable} ${notoSerifTelugu.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#FFF5DF] text-[#59483C] selection:bg-[#AD4548]/15 selection:text-[#AD4548]">
        {children}
      </body>
    </html>
  );
}
