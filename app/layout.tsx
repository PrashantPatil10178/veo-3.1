/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import type { Metadata } from "next";
import "./app.css";

export const metadata: Metadata = {
  title: "Veo Studio",
  description: "AI Video Generation Studio powered by Google Gemini",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
