import type { Metadata } from "next";
import { LenisProvider } from "@/components/providers/LenisProvider";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://kennydee-amorgiente.vercel.app"),
  title: {
    default: "Kenny Dee Amorgiente | Web Developer",
    template: "%s | Kenny Dee Amorgiente",
  },
  description:
    "IT graduate from Foundation University, Dumaguete. I build scalable backends and interactive frontends - Next.js, Node.js, CodeIgniter, React, PostgreSQL.",
  openGraph: {
    title: "Kenny Dee Amorgiente | Web Developer",
    description:
      "Portfolio of Kenny Dee Amorgiente, focused on scalable backend systems and interactive frontend workflows.",
    images: ["/images/profile/MyProfile.png"],
    locale: "en_PH",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
