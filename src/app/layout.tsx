import type { Metadata } from "next";
import { Google_Sans_Code } from "next/font/google";
import "./globals.css";

const googleSansCode = Google_Sans_Code({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Thư Tình 💕",
  description: "Những lá thư tình đẹp đẽ từ mới nhất đến cũ nhất",
  keywords: ["tình yêu", "thư tình", "lãng mạn", "mối quan hệ", "kỷ niệm"],
  authors: [{ name: "Người Yêu Của Em" }],
  openGraph: {
    title: "Thư Tình 💕",
    description: "Những lá thư tình đẹp đẽ từ mới nhất đến cũ nhất",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${googleSansCode.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
