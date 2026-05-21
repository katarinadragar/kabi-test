import type { Metadata } from "next";
import Script from "next/script";
import localFont from 'next/font/local'
import "./globals.css";

export const metadata: Metadata = {
  title: "KABI TEST vaja",
  description: "Začetni projekt za programersko vajo",
};

const openSansFont = localFont({
  src: [
    {
      path: "../public/fonts/Open_Sans/static/OpenSans-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/Open_Sans/static/OpenSans-Bold.ttf",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--openSans",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sl" className={openSansFont.variable}>
      <body>
        {children}
        <Script
          src="https://kit.fontawesome.com/9827c380b3.js"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
