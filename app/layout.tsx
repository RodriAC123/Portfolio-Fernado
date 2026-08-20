import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Fernando Augusto Zárate | Kinesiología y Fisiatría",
  description:
    "Identidad profesional de Fernando Augusto Zárate, Lic. en Kinesiología y Fisiatría, M.P. 915.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className={geist.variable}>{children}</body>
    </html>
  );
}
