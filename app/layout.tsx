import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Univer Portal Bug Report",
  description: "Bug report: Univer v0.10.11 incompatibility with React Portals",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div style={{
          minHeight: '100vh',
          background: '#ffffff',
          color: '#1a1a1a',
        }}>
          {children}
        </div>
      </body>
    </html>
  );
}
