import { Card } from "@/components/ui/card"
import { BookOpen, Users, Code, Lightbulb } from "lucide-react"

const impacts = [
  {
    icon: BookOpen,
    title: "Academic Contribution",
    description: "Published findings at university research symposium, advancing the field of explainable robotics.",
  },
  {
    icon: Users,
    title: "Stakeholder Trust",
    description: "30% improvement in trust metrics through transparent decision-making explanations.",
  },
  {
    icon: Code,
    title: "Open Research",
    description: "Reproducible experiments with published code, datasets, and evaluation scripts.",
  },
  {
    icon: Lightbulb,
    title: "Future Applications",
    description: "Foundation for real-world deployment in hospitals, warehouses, and public spaces.",
  },
]

export function ResearchImpact() {
  return (
    <section className="space-y-6 pb-12">
      <div className="text-center space-y-2">
        <h3 className="text-2xl font-semibold text-foreground">Research Impact</h3>
        <p className="text-muted-foreground">Contributions to autonomy research and long-term applications</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {impacts.map((impact, index) => (
          <Card key={index} className="p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-accent/10">
                <impact.icon className="w-5 h-5 text-accent" />
              </div>
              <h4 className="text-lg font-medium text-foreground">{impact.title}</h4>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">{impact.description}</p>
          </Card>
        ))}
      </div>
      <Card className="p-8 bg-primary/5 border-primary/20">
        <div className="text-center space-y-4 max-w-3xl mx-auto">
          <h4 className="text-xl font-semibold text-foreground">Future Enhancements</h4>
          <p className="text-sm text-muted-foreground leading-relaxed">
            This research lays the groundwork for extending to real-world robot navigation with human participants,
            incorporating multi-modal sensing (vision + lidar), hybrid RL + imitation learning approaches, and
            interactive dashboards for real-time explainability in production environments.
          </p>
        </div>
      </Card>
    </section>
  )
}
