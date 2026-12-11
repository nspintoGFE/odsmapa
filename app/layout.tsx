import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mapa Federal de Proyectos ODS · UTN",
  description: "Proyectos de la Universidad Tecnológica Nacional que contribuyen a los 17 Objetivos de Desarrollo Sostenible en Argentina.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className="antialiased">{children}</body>
    </html>
  );
}
