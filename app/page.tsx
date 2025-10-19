import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { MetricsGrid } from "@/components/metrics-grid"
import { SimulationVisualization } from "@/components/simulation-visualization"
import { ExplainabilitySection } from "@/components/explainability-section"
import { MilestonesTimeline } from "@/components/milestones-timeline"
import { ArchitectureSection } from "@/components/architecture-section"
import { ResearchImpact } from "@/components/research-impact"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8 space-y-12">
        <HeroSection />
        <MetricsGrid />
        <SimulationVisualization />
        <ExplainabilitySection />
        <MilestonesTimeline />
        <ArchitectureSection />
        <ResearchImpact />
      </main>
    </div>
  )
}
