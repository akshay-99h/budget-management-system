export const landingTitle = "Budget 2025 | Personal Budget and Expense Tracker"
export const landingDescription =
  "Track income, expenses, savings goals, loans, and monthly category budgets in one account-based personal finance workspace."

export function getProductionOrigin(): URL | undefined {
  const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL
  const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL
  const candidate = configuredUrl || (productionHost ? `https://${productionHost}` : undefined)

  if (!candidate) return

  const url = new URL(candidate)
  if (url.protocol === "https:" || url.protocol === "http:") return new URL(url.origin)
}
