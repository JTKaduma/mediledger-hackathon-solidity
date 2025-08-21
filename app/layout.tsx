import "./globals.css";
import "@rainbow-me/rainbowkit/styles.css";  // 👈 Add this line
import type { Metadata } from "next";
import Providers from "./providers";

export const metadata: Metadata = {
  title: "MediLedger",
  description: "A decentralized application for managing medical records",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
