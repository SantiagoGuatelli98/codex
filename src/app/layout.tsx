import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NUR Pilates Lomas",
  description: "Demo creativa para un estudio de Pilates Reformer en Lomas de Zamora."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
