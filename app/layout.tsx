import type { Metadata } from "next";
import { Roboto, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import GradientBackground from "@/components/backgrounds/GradientBackground";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "EmAuth | End Passwords. Secure Identity.",
  description: "Enterprise-grade passwordless authentication and identity infrastructure. Biometric, cryptographic, and post-quantum secure authentication with developer SDKs.",
  keywords: ["passwordless", "authentication", "identity", "biometric", "security", "enterprise", "SSO", "MFA"],
  authors: [{ name: "EmAuth" }],
  openGraph: {
    title: "EmAuth | End Passwords. Secure Identity.",
    description: "Enterprise-grade passwordless authentication and identity infrastructure.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "EmAuth | End Passwords. Secure Identity.",
    description: "Enterprise-grade passwordless authentication and identity infrastructure.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${roboto.variable} ${jetbrainsMono.variable} font-sans antialiased bg-white`}
      >
        {/* Stream-style gradient background */}
        <GradientBackground />
        {children}
      </body>
    </html>
  );
}

