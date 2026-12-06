import type { Metadata } from "next";
import { LenisProvider } from "@/components/providers/LenisProvider";
import "./portfolio.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://kennydee-amorgiente.vercel.app"),
  title: {
    default: "Kenny Dee Amorgiente | Web Developer & IT Support Specialist",
    template: "%s | Kenny Dee Amorgiente",
  },
  description:
    "Web developer and IT Support Specialist at Pac-Biz Out Sourcing, available for project-based website and web app development.",
  openGraph: {
    title: "Kenny Dee Amorgiente | Web Developer",
    description:
      "Explore my work on ticketing systems, payroll, and dashboards. Available for project-based website and web app development.",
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
