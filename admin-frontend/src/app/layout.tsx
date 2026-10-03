import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { AdminShell } from "@/components/AdminShell";
import { AuthProvider } from "@/lib/auth";
import "./globals.css";

const adminFont = Manrope({
  variable: "--font-admin",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "VANNA Admin",
  description: "VANNA admin dashboard",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={`${adminFont.variable} font-sans antialiased`}>
        <AuthProvider>
          <AdminShell>{children}</AdminShell>
        </AuthProvider>
      </body>
    </html>
  );
}
