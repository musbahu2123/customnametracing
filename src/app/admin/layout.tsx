// src/app/admin/layout.tsx
import type { Metadata } from "next";
import { Suspense } from "react";
import { Baloo_2, Nunito } from "next/font/google";
import "../globals.css";
import AdminShell from "./AdminShell";

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const baloo = Baloo_2({
  subsets: ["latin"],
  variable: "--font-baloo",
  weight: ["600", "700", "800"],
  display: "swap",
});

export const instant = false;

export const metadata: Metadata = {
  title: "Admin - Custom Name Tracing",
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${nunito.variable} ${baloo.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-paper text-ink font-sans">
        <Suspense fallback={null}>
          <AdminShell>{children}</AdminShell>
        </Suspense>
      </body>
    </html>
  );
}