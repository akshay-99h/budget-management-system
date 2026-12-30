import type { Metadata } from "next"
import type { ReactNode } from "react"
import { getProductionOrigin, landingDescription, landingTitle } from "@/lib/site-metadata"

const origin = getProductionOrigin()
const landingUrl = origin ? new URL("/landing", origin) : undefined
const isVercelPreview = process.env.VERCEL_ENV === "preview"

export const metadata: Metadata = {
  metadataBase: origin,
  title: landingTitle,
  description: landingDescription,
  alternates: landingUrl ? { canonical: landingUrl } : undefined,
  robots: { index: !isVercelPreview, follow: !isVercelPreview },
  openGraph: {
    type: "website",
    siteName: "Budget 2025",
    url: landingUrl,
    title: landingTitle,
    description: landingDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: landingTitle,
    description: landingDescription,
  },
}

export default function LandingLayout({ children }: { children: ReactNode }) {
  return children
}
