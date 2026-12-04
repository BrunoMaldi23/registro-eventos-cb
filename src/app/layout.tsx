import type { Metadata } from "next";
import "./globals.css";
import { EventosProvider } from "@/context/EventosContext";

export const metadata: Metadata = {
  title: "Eventos y Asistencia Bautista",
  description: "Preinscripción y asistencia a actividades del Colegio Bautista.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es">
      <body className="min-h-screen"><EventosProvider>{children}</EventosProvider></body>
    </html>
  );
}
