import type { MetadataRoute } from "next"
import { getProductionOrigin } from "@/lib/site-metadata"

export default function robots(): MetadataRoute.Robots {
  const origin = getProductionOrigin()

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: origin && process.env.VERCEL_ENV !== "preview" ? new URL("/sitemap.xml", origin).href : undefined,
  }
}
