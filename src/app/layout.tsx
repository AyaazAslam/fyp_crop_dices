import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { AppRoot } from "@/components/app-root";

export const metadata: Metadata = {
  title: "Crop Disease Detector Enterprise UI",
  description: "Mock enterprise UI for crop disease detection in Bahawalpur.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AppRoot>{children}</AppRoot>
      </body>
    </html>
  );
}
