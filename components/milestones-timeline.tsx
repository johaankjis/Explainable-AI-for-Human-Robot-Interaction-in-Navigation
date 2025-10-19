import { Card } from "@/components/ui/card"
import { CheckCircle2, Circle } from "lucide-react"

const milestones = [
  {
    week: "Week 1-2",
    title: "Multi-Agent Simulation",
    description: "Built ROS-based navigation simulation environment",
    status: "completed",
  },
  {
    week: "Week 3-4",
    title: "Imitation Learning",
    description: "Trained agent with human trajectory data",
    status: "completed",
  },
  {
    week: "Week 5-6",
    title: "SHAP Integration",
    description: "Integrated explainability and generated insights",
    status: "completed",
  },
  {
    week: "Week 7-8",
    title: "Validation & Publication",
    description: "Validated across environments and prepared research paper",
    status: "completed",
  },
]

export function MilestonesTimeline() {
  return (
    <section className="space-y-6">
      <div className="text-center space-y-2">
        <h3 className="text-2xl font-semibold text-foreground">Project Timeline</h3>
        <p className="text-muted-foreground">8-week research and development milestones</p>
      </div>
      <Card className="p-6">
        <div className="space-y-6">
          {milestones.map((milestone, index) => (
            <div key={index} className="flex gap-4">
              <div className="flex flex-col items-center">
                {milestone.status === "completed" ? (
                  <CheckCircle2 className="w-6 h-6 text-chart-1" />
                ) : (
                  <Circle className="w-6 h-6 text-muted-foreground" />
                )}
                {index < milestones.length - 1 && <div className="w-0.5 h-full min-h-12 bg-border mt-2" />}
              </div>
              <div className="flex-1 pb-6">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-xs font-mono text-muted-foreground">{milestone.week}</span>
                  <h4 className="text-base font-medium text-foreground">{milestone.title}</h4>
                </div>
                <p className="text-sm text-muted-foreground">{milestone.description}</p>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </section>
  )
}
