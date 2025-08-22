import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HomeSlice - Real Estate Investment Platform",
  description: "Invest in premium real estate with cryptocurrency payments on the Stellar blockchain",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
