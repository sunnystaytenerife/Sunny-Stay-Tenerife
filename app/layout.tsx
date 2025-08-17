import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sunny Stay Tenerife",
  description: "Alojamientos por toda la isla — consúltanos disponibilidad por WhatsApp o email.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
