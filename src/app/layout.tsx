import type { Metadata } from "next";
import { Fira_Code } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import ThemeProvider from "@/components/theme-provider";
import PortfolioChat from "@/components/portfolio-chat";

const satoshi = localFont({
  src: "../../public/fonts/satoshi-variable.woff2",
  variable: "--font-satoshi",
  weight: "300 900",
  display: "swap",
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira-code",
});

export const metadata: Metadata = {
  title: "Diary Valisoa",
  description: "Portfolio de diary valisoa etudiant en L3 Informatique à l'ENI Fianarantsoa.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" suppressHydrationWarning className="scroll-smooth">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(sessionStorage.getItem("intro-seen"))document.documentElement.dataset.introSeen=""}catch(e){}`,
          }}
        />
      </head>
      <body className={`${satoshi.variable} ${firaCode.variable} font-sans antialiased`}>
        <ThemeProvider>
          {children}
          <PortfolioChat />
        </ThemeProvider>
      </body>
    </html>
  );
}
