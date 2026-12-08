import type { Metadata } from "next";
import { Big_Shoulders_Stencil, Barlow, Barlow_Condensed } from "next/font/google";
import "./globals.css";

const stencil = Big_Shoulders_Stencil({ weight: ["800", "900"], subsets: ["latin"], variable: "--f-stencil" });
const cond = Barlow_Condensed({ weight: ["500", "700", "800"], subsets: ["latin"], variable: "--f-cond" });
const body = Barlow({ weight: ["400", "500", "600"], subsets: ["latin"], variable: "--f-body" });

export const metadata: Metadata = {
  title: "Academia Mega Forma — Curimatá, PI",
  description: "Musculação, funcional e avaliação física em Curimatá-PI. Agende sua aula experimental.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${stencil.variable} ${cond.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
