import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "True Blueprint Beds - Alojamiento para Nómadas Digitales en Colombia",
  description: "Plataforma de alojamiento de larga estancia para nómadas digitales con WiFi y seguridad verificados",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
