import type { MetadataRoute } from "next"
import { getProductionOrigin } from "@/lib/site-metadata"

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getProductionOrigin()

  if (!origin || process.env.VERCEL_ENV === "preview") return []
  return [{ url: new URL("/landing", origin).href }]
}
