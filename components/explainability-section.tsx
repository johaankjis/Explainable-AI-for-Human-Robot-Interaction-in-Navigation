"use client"

import { Card } from "@/components/ui/card"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts"
import { Info } from "lucide-react"

const shapData = [
  { feature: "Distance to Goal", impact: 0.42, color: "hsl(var(--chart-1))" },
  { feature: "Human Proximity", impact: 0.28, color: "hsl(var(--chart-2))" },
  { feature: "Obstacle Density", impact: 0.18, color: "hsl(var(--chart-3))" },
  { feature: "Path Clearance", impact: 0.12, color: "hsl(var(--chart-4))" },
]

export function ExplainabilitySection() {
  return (
    <section className="space-y-6">
      <div className="text-center space-y-2">
        <h3 className="text-2xl font-semibold text-foreground">SHAP Explainability Analysis</h3>
        <p className="text-muted-foreground">Understanding robot decision-making through feature attribution</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6 space-y-4">
          <div className="flex items-start gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
              <Info className="w-5 h-5 text-primary" />
            </div>
            <div className="space-y-1 flex-1">
              <h4 className="text-lg font-medium text-foreground">Feature Importance</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                SHAP values reveal which features most influence navigation decisions, providing transparency into the
                robot's reasoning process.
              </p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={shapData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
              <YAxis dataKey="feature" type="category" stroke="hsl(var(--muted-foreground))" width={120} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
              <Bar dataKey="impact" radius={[0, 8, 8, 0]}>
                {shapData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card className="p-6 space-y-6">
          <div className="space-y-1">
            <h4 className="text-lg font-medium text-foreground">Decision Insights</h4>
            <p className="text-sm text-muted-foreground">Key findings from explainability analysis</p>
          </div>
          <div className="space-y-4">
            {[
              {
                title: "Goal-Oriented Behavior",
                description:
                  "Distance to goal is the primary driver (42% impact), showing the agent prioritizes reaching destinations efficiently.",
              },
              {
                title: "Human-Aware Navigation",
                description:
                  "Human proximity accounts for 28% of decisions, demonstrating learned social navigation patterns.",
              },
              {
                title: "Adaptive Path Planning",
                description:
                  "Obstacle density and path clearance combine for 30% impact, enabling dynamic environment adaptation.",
              },
            ].map((insight, index) => (
              <div key={index} className="space-y-2 p-4 rounded-lg bg-muted/50">
                <h5 className="text-sm font-medium text-foreground">{insight.title}</h5>
                <p className="text-xs text-muted-foreground leading-relaxed">{insight.description}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  )
}
