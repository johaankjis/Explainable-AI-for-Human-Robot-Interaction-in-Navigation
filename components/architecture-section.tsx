import { Card } from "@/components/ui/card"
import { Cpu, Database, Brain, LineChart } from "lucide-react"

const components = [
  {
    icon: Cpu,
    title: "Simulation Layer",
    description: "ROS + Python multi-agent environment",
    tech: ["ROS", "Python", "Gazebo"],
  },
  {
    icon: Database,
    title: "Data Pipeline",
    description: "Human trajectory collection and processing",
    tech: ["Dataset Aggregation", "Preprocessing", "Augmentation"],
  },
  {
    icon: Brain,
    title: "Learning Module",
    description: "Imitation learning with behavior cloning",
    tech: ["Behavior Cloning", "Neural Networks", "PyTorch"],
  },
  {
    icon: LineChart,
    title: "Explainability",
    description: "SHAP-based decision interpretation",
    tech: ["SHAP", "Feature Attribution", "Visualization"],
  },
]

export function ArchitectureSection() {
  return (
    <section className="space-y-6">
      <div className="text-center space-y-2">
        <h3 className="text-2xl font-semibold text-foreground">System Architecture</h3>
        <p className="text-muted-foreground">End-to-end framework for explainable robot navigation</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {components.map((component, index) => (
          <Card key={index} className="p-6 space-y-4 hover:border-primary/50 transition-colors">
            <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10">
              <component.icon className="w-6 h-6 text-primary" />
            </div>
            <div className="space-y-2">
              <h4 className="text-base font-medium text-foreground">{component.title}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{component.description}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {component.tech.map((tech, techIndex) => (
                <span key={techIndex} className="text-xs px-2 py-1 rounded-md bg-muted text-muted-foreground font-mono">
                  {tech}
                </span>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}
