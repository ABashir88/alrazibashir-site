import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Alrazi Bashir | Enterprise Account Executive | Hiring Overview",
  description: "Enterprise Account Executive with 6+ years of full-cycle B2B SaaS sales across Voice AI, CPaaS, CCaaS, and automation. $1M+ closed at Twilio, $1.2M quota at Telnyx, 15+ multi-year agreements, $65K–$550K ACV.",
  alternates: { canonical: "/hiring" },
  openGraph: {
    title: "Alrazi Bashir | Hiring Overview",
    description: "Enterprise Account Executive in B2B SaaS: new business development, territory ownership and Mid-Market & Commercial growth.",
    url: "https://alrazibashir.com/hiring",
    type: "profile",
    images: ["/opengraph-image"],
  },
  twitter: { card: "summary_large_image", images: ["/opengraph-image"] },
};

export default function HiringLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
