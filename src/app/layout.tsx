import type { Metadata, Viewport } from "next";
import { Manrope, Sora } from "next/font/google";
import { FinanceProvider } from "@/context/FinanceContext";
import "./globals.css";

const body = Manrope({
  variable: "--font-body",
  subsets: ["latin"],
});

const display = Sora({
  variable: "--font-display",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tally — Privacy-first personal finance",
  description:
    "Track expenses, budgets, and insights locally. No account required.",
  applicationName: "Tally",
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07120e",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${body.variable} ${display.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full font-[family-name:var(--font-body)]">
        <FinanceProvider>{children}</FinanceProvider>
      </body>
    </html>
  );
}
