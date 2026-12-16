import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SOMAL E.I.R.L. | Renueva, mejora y transforma tus espacios",
  description:
    "Soluciones de remodelación, mejoramiento y mantenimiento para hogares, oficinas y espacios empresariales. Cotiza tu proyecto con SOMAL E.I.R.L.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
