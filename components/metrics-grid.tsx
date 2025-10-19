import { Card } from "@/components/ui/card"
import { TrendingUp, Shield, Brain, Award } from "lucide-react"

const metrics = [
  {
    icon: TrendingUp,
    label: "Path Efficiency",
    value: "+28%",
    description: "Improvement vs baseline",
    color: "text-chart-1",
  },
  {
    icon: Shield,
    label: "Collision Reduction",
    value: "40%",
    description: "In cluttered environments",
    color: "text-chart-2",
  },
  {
    icon: Brain,
    label: "Trust Improvement",
    value: "+30%",
    description: "Stakeholder confidence",
    color: "text-chart-3",
  },
  {
    icon: Award,
    label: "Research Impact",
    value: "100%",
    description: "Symposium presentation",
    color: "text-chart-4",
  },
]

export function MetricsGrid() {
  return (
    <section className="space-y-6">
      <div className="text-center space-y-2">
        <h3 className="text-2xl font-semibold text-foreground">Key Performance Indicators</h3>
        <p className="text-muted-foreground">Validated results from controlled simulation experiments</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric) => (
          <Card key={metric.label} className="p-6 space-y-4 hover:border-primary/50 transition-colors">
            <div className="flex items-center justify-between">
              <metric.icon className={`w-8 h-8 ${metric.color}`} />
            </div>
            <div className="space-y-1">
              <p className="text-3xl font-bold text-foreground">{metric.value}</p>
              <p className="text-sm font-medium text-foreground">{metric.label}</p>
              <p className="text-xs text-muted-foreground">{metric.description}</p>
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}
