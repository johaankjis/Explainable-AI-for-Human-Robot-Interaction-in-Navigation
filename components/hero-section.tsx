import { Badge } from "@/components/ui/badge"

export function HeroSection() {
  return (
    <section className="text-center space-y-6 py-12">
      <div className="flex items-center justify-center gap-2">
        <Badge variant="secondary" className="text-xs">
          Research Project
        </Badge>
        <Badge variant="outline" className="text-xs">
          University Symposium 2024
        </Badge>
      </div>
      <div className="space-y-4 max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-balance leading-tight">
          Explainable AI for Human-Robot Shared Navigation
        </h2>
        <p className="text-lg text-muted-foreground text-balance leading-relaxed max-w-3xl mx-auto">
          Combining multi-agent simulation, imitation learning, and SHAP explainability to improve path efficiency,
          reduce collisions, and increase trust in robotic decision-making for shared navigation spaces.
        </p>
      </div>
    </section>
  )
}
