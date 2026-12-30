import { ImageResponse } from "next/og"

export const alt = "Budget 2025 personal budget and expense tracker"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

const exampleBudgets = [
  { category: "Home", used: 76 },
  { category: "Groceries", used: 56 },
  { category: "Travel", used: 32 },
]

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ display: "flex", alignItems: "center", gap: 56, width: "100%", height: "100%", padding: 64, color: "#f1f5f9", background: "#0b1424" }}>
        <div style={{ display: "flex", flexDirection: "column", width: 540 }}>
          <div style={{ fontSize: 26, color: "#7dd3fc", marginBottom: 24 }}>Budget 2025</div>
          <div style={{ fontSize: 67, lineHeight: 1.03, fontWeight: 700 }}>Know where your money went.</div>
          <div style={{ fontSize: 27, color: "#a8bad5", marginTop: 24 }}>Expenses, category budgets, and loan tracking.</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 22, flex: 1, padding: 34, background: "#152338", border: "1px solid #385477", borderRadius: 24 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 24 }}>Monthly budget <span style={{ fontSize: 15, color: "#7dd3fc" }}>Sample</span></div>
          {exampleBudgets.map(({ category, used }) => (
            <div key={category} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 18, color: "#d4e1f4" }}><span>{category}</span><span>{used}%</span></div>
              <div style={{ display: "flex", width: "100%", height: 9, borderRadius: 10, background: "#2b3f5c" }}><div style={{ width: `${used}%`, height: 9, borderRadius: 10, background: "#38bdf8" }} /></div>
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  )
}
