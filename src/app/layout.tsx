import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Outfit } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/shared/Navbar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://shashanknu.dev"),
  title: {
    default: "Shashank N U | QA Automation Engineer & SDET",
    template: "%s | Shashank N U",
  },
  description:
    "Expert QA Automation Engineer & SDET specializing in scalable test frameworks, Playwright, TypeScript, and CI/CD. Building reliable enterprise software at TCS.",
  keywords: [
    "Shashank N U",
    "QA Automation Engineer",
    "SDET",
    "Test Automation Framework",
    "Playwright",
    "TypeScript Testing",
    "CI/CD Pipeline",
    "TCS Engineer",
    "Software Quality Assurance",
    "E2E Testing",
  ],
  authors: [{ name: "Shashank N U", url: "https://shashanknu.dev" }],
  creator: "Shashank N U",
  publisher: "Shashank N U",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://shashanknu.dev",
    title: "Shashank N U | QA Automation Engineer & SDET",
    description:
      "Specializing in building scalable, resilient test automation frameworks. Discover my professional sequence and technical capabilities.",
    siteName: "Shashank N U Portfolio",
    images: [
      {
        url: "/og-image.png", // We'll assume this exists or is standard
        width: 1200,
        height: 630,
        alt: "Shashank N U Portfolio - SDET & QA Automation",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shashank N U | QA Automation Engineer & SDET",
    description:
      "Expertise in Playwright, TypeScript, and CI/CD. Building enterprise testing solutions.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "verification_token_here", // Placeholder
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Shashank N U",
  url: "https://shashanknu.dev",
  image: "https://shashanknu.dev/images/intimidating_portrait.png",
  jobTitle: "QA Automation Engineer",
  worksFor: {
    "@type": "Organization",
    name: "TCS (Tata Consultancy Services)",
  },
  description:
    "Expert QA Automation Engineer specializing in Playwright, TypeScript, and building scalable test frameworks.",
  sameAs: [
    "https://github.com/shashanknu",
    "https://linkedin.com/in/shashanknu", // Assuming standard URL pattern
  ],
  knowsAbout: [
    "Quality Assurance",
    "Test Automation",
    "SDET",
    "Playwright",
    "TypeScript",
    "CI/CD",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' className='scroll-smooth' suppressHydrationWarning>
      <head>
        <script
          type='application/ld+json'
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} ${outfit.variable} antialiased`}
      >
        <div className='mesh-background' />
        <div className='noise-overlay' />
        <Navbar />
        <main className='relative z-10'>{children}</main>
      </body>
    </html>
  );
}
