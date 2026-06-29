import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GM Nahid — Entrepreneur · Student · Visionary",
  description: "The official portfolio of GM Nahid — Chief Operating Officer at Rony Plywood Industries, undergraduate at Stamford University, Bangladesh. A man of vision building the future.",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body className="min-h-full flex flex-col relative font-sans">
        {children}
      </body>
    </html>
  );
}
